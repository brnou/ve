import { useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { useScroll } from '@react-three/drei'
import * as THREE from 'three'

const vert = `
varying vec2 vUv;
void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }
`

const frag = `
uniform float uTime;
uniform float uTransition;
varying vec2 vUv;

vec4 permute(vec4 x){return mod(((x*34.)+1.)*x,289.);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-.85373472095314*r;}
vec3 fade(vec3 t){return t*t*t*(t*(t*6.-15.)+10.);}

float cnoise(vec3 P){
  vec3 Pi0=floor(P),Pi1=Pi0+1.;
  Pi0=mod(Pi0,289.);Pi1=mod(Pi1,289.);
  vec3 Pf0=fract(P),Pf1=Pf0-1.;
  vec4 ix=vec4(Pi0.x,Pi1.x,Pi0.x,Pi1.x);
  vec4 iy=vec4(Pi0.y,Pi0.y,Pi1.y,Pi1.y);
  vec4 iz0=vec4(Pi0.z),iz1=vec4(Pi1.z);
  vec4 ixy=permute(permute(ix)+iy);
  vec4 ixy0=permute(ixy+iz0),ixy1=permute(ixy+iz1);
  vec4 gx0=ixy0/7.,gy0=fract(floor(gx0)/7.)-.5;gx0=fract(gx0);
  vec4 gz0=vec4(.5)-abs(gx0)-abs(gy0);
  vec4 sz0=step(gz0,vec4(0.));gx0-=sz0*(step(0.,gx0)-.5);gy0-=sz0*(step(0.,gy0)-.5);
  vec4 gx1=ixy1/7.,gy1=fract(floor(gx1)/7.)-.5;gx1=fract(gx1);
  vec4 gz1=vec4(.5)-abs(gx1)-abs(gy1);
  vec4 sz1=step(gz1,vec4(0.));gx1-=sz1*(step(0.,gx1)-.5);gy1-=sz1*(step(0.,gy1)-.5);
  vec3 g000=vec3(gx0.x,gy0.x,gz0.x),g100=vec3(gx0.y,gy0.y,gz0.y);
  vec3 g010=vec3(gx0.z,gy0.z,gz0.z),g110=vec3(gx0.w,gy0.w,gz0.w);
  vec3 g001=vec3(gx1.x,gy1.x,gz1.x),g101=vec3(gx1.y,gy1.y,gz1.y);
  vec3 g011=vec3(gx1.z,gy1.z,gz1.z),g111=vec3(gx1.w,gy1.w,gz1.w);
  vec4 n0=taylorInvSqrt(vec4(dot(g000,g000),dot(g010,g010),dot(g100,g100),dot(g110,g110)));
  g000*=n0.x;g010*=n0.y;g100*=n0.z;g110*=n0.w;
  vec4 n1=taylorInvSqrt(vec4(dot(g001,g001),dot(g011,g011),dot(g101,g101),dot(g111,g111)));
  g001*=n1.x;g011*=n1.y;g101*=n1.z;g111*=n1.w;
  float n000=dot(g000,Pf0),n100=dot(g100,vec3(Pf1.x,Pf0.yz));
  float n010=dot(g010,vec3(Pf0.x,Pf1.y,Pf0.z)),n110=dot(g110,vec3(Pf1.xy,Pf0.z));
  float n001=dot(g001,vec3(Pf0.xy,Pf1.z)),n101=dot(g101,vec3(Pf1.x,Pf0.y,Pf1.z));
  float n011=dot(g011,vec3(Pf0.x,Pf1.yz)),n111=dot(g111,Pf1);
  vec3 fxyz=fade(Pf0);
  vec4 nz=mix(vec4(n000,n100,n010,n110),vec4(n001,n101,n011,n111),fxyz.z);
  vec2 nyz=mix(nz.xy,nz.zw,fxyz.y);
  return 2.2*mix(nyz.x,nyz.y,fxyz.x);
}

float fbm(vec3 p){
  float v=0.,a=.5;
  for(int i=0;i<4;i++){v+=a*cnoise(p);p*=2.;a*=.5;}
  return v;
}

// ── LUXURY LIGHT SCENES ──────────────────────────────────────
vec3 scene(vec2 uv, float idx, float t){
  float n = fbm(vec3(uv*2., t*.12));

  // 0 — CHAOS: warm cream with agitated dark veins
  if(idx<.5){
    float turb = fbm(vec3(uv*6.+n*.4, t*.6));
    float vein = abs(sin(uv.x*20.+sin(uv.y*15.+t*2.)*1.5));
    vein = smoothstep(.6,1.,vein);
    vec3 cream  = vec3(.980,.965,.945);
    vec3 warm   = vec3(.930,.890,.840);
    vec3 shadow = vec3(.560,.480,.380);
    return mix(cream, mix(warm, shadow, vein*.4), turb*.3+.1);
  }

  // 1 — AUTOMATION: pale blue-ivory with flowing silver streams
  if(idx<1.5){
    float stream = sin(uv.x*35.+t*3.+fbm(vec3(uv*1.5,t*.25))*2.5);
    float glow   = smoothstep(.75,1.,stream)*.5;
    vec3 ice    = vec3(.938,.952,.972);
    vec3 silver = vec3(.780,.820,.880);
    vec3 azure  = vec3(.680,.740,.820);
    return mix(ice, mix(silver, azure, glow), fbm(vec3(uv*3.,t*.1))*.25+glow*.3);
  }

  // 2 — LEAD CITY: soft sage-green with luminous city glow
  if(idx<2.5){
    float city = fbm(vec3(uv*4., t*.08));
    float grd  = smoothstep(0.,.6,uv.y);
    float arch = smoothstep(.3,.8,abs(sin(uv.x*12.+n*.3))*(1.-uv.y*.5));
    vec3 linen = vec3(.965,.955,.940);
    vec3 sage  = vec3(.820,.880,.820);
    vec3 jade  = vec3(.680,.820,.730);
    return mix(linen, mix(sage, jade, arch*.6), city*.2+grd*.1);
  }

  // 3 — CONTENT ENGINE: warm rose-blush with golden light
  if(idx<3.5){
    float burst = fbm(vec3(uv*3.5, t*.3));
    float wave  = abs(sin(uv.x*10.+t*.8))*abs(cos(uv.y*8.-t*.4));
    float spark = smoothstep(.5,1.,wave+burst*.25);
    vec3 ivory = vec3(.990,.978,.960);
    vec3 blush = vec3(.960,.910,.890);
    vec3 rose  = vec3(.920,.800,.770);
    vec3 gold  = vec3(.940,.860,.680);
    return mix(ivory, mix(blush, mix(rose, gold, spark*.6), burst*.3+.1), .2);
  }

  // 4 — CLOUD INFRA: crisp white-blue tech grid
  if(idx<4.5){
    float gx  = smoothstep(.95,1.,fract(uv.x*16.));
    float gy  = smoothstep(.95,1.,fract(uv.y*16.));
    float grid = max(gx,gy)*.35;
    float atm  = fbm(vec3(uv*2.,t*.15));
    float data = smoothstep(.8,1.,abs(sin(uv.y*60.-t*6.)))*.15;
    vec3 white = vec3(.975,.978,.985);
    vec3 sky   = vec3(.880,.910,.950);
    vec3 steel = vec3(.720,.760,.820);
    return mix(white, mix(sky, steel, grid+data), atm*.15+grid*.4);
  }

  // 5 — AI FUTURE: luminous champagne gold metropolis
  float glow   = fbm(vec3(uv*2., t*.06));
  float horizon= smoothstep(.5,0.,uv.y)*.4;
  float spire  = smoothstep(.015,0.,abs(uv.x-.5))*uv.y*.6;
  vec3 pearl  = vec3(.990,.982,.965);
  vec3 champ  = vec3(.950,.900,.720);
  vec3 gold   = vec3(.880,.760,.440);
  vec3 amber  = vec3(.820,.660,.320);
  return mix(pearl, mix(champ, mix(gold, amber, horizon+spire), glow*.35), .15+spire*.3);
}

void main(){
  vec2 uv = vUv;
  float t  = uTransition;
  float bl = fract(t);
  float intensity = sin(bl*3.14159);

  // Gentle organic distortion
  float dn = fbm(vec3(uv*3., uTime*.3));
  vec2 dUV = uv + vec2(dn)*.04*intensity;

  // Subtle chromatic separation
  float sh = intensity*.012;
  vec2 uvR = dUV+vec2(sh,sh*.5);
  vec2 uvG = dUV;
  vec2 uvB = dUV-vec2(sh,sh*.5);

  float cur  = floor(t);
  float nxt  = min(cur+1.,5.);

  // Noise-mask fluid dissolve
  float mask  = fbm(vec3(uv*2.5, uTime*.2+bl*1.5));
  float blend = smoothstep(mask-.25, mask+.25, smoothstep(0.,1.,bl));

  vec3 cR = mix(scene(uvR,cur,uTime), scene(uvR,nxt,uTime), blend);
  vec3 cG = mix(scene(uvG,cur,uTime), scene(uvG,nxt,uTime), blend);
  vec3 cB = mix(scene(uvB,cur,uTime), scene(uvB,nxt,uTime), blend);

  vec3 col = vec3(cR.r, cG.g, cB.b);

  // Soft edge vignette (light — darkens edges just 10%)
  vec2 vig = vUv*2.-1.;
  col *= 1. - dot(vig*.4, vig*.4)*.18;

  // Very subtle grain
  col += (cnoise(vec3(vUv*600., uTime*20.))*.5+.5)*.008 - .004;

  gl_FragColor = vec4(clamp(col,0.,1.), 1.);
}
`

export default function Scene() {
  const mat = useRef()
  const scroll = useScroll()
  const { viewport } = useThree()
  const sT = useRef(0)

  useFrame((state, delta) => {
    if (!mat.current) return
    sT.current = THREE.MathUtils.damp(sT.current, scroll.offset * 5, 3.5, delta)
    mat.current.uniforms.uTime.value = state.clock.elapsedTime
    mat.current.uniforms.uTransition.value = sT.current
  })

  return (
    <mesh scale={[viewport.width, viewport.height, 1]}>
      <planeGeometry args={[1, 1, 1, 1]} />
      <shaderMaterial
        ref={mat}
        vertexShader={vert}
        fragmentShader={frag}
        uniforms={{
          uTime: { value: 0 },
          uTransition: { value: 0 },
        }}
      />
    </mesh>
  )
}
