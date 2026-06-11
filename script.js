document.addEventListener('DOMContentLoaded', () => {
  
  /* =========================================
     1. CUSTOM CURSOR
  ========================================= */
  const cursor = document.getElementById('cursor');
  
  document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
  });

  document.body.addEventListener('mouseover', (e) => {
    if (
      e.target.closest('.hover-target') || 
      e.target.closest('button') || 
      e.target.closest('a') || 
      e.target.tagName === 'INPUT'
    ) {
      cursor.classList.add('hovering');
    }
  });

  document.body.addEventListener('mouseout', (e) => {
    if (
      e.target.closest('.hover-target') || 
      e.target.closest('button') || 
      e.target.closest('a') || 
      e.target.tagName === 'INPUT'
    ) {
      cursor.classList.remove('hovering');
    }
  });

  /* =========================================
     2. THEME TOGGLE (Light / Dark)
  ========================================= */
  const themeBtn = document.getElementById('themeBtn');
  
  themeBtn.addEventListener('click', () => {
    document.body.classList.toggle('light-mode');
    document.body.classList.toggle('dark-mode');
    
    if (document.body.classList.contains('light-mode')) {
      themeBtn.textContent = "Mode Sombre";
    } else {
      themeBtn.textContent = "Mode Clair";
    }
  });

  /* =========================================
     3. SCROLL ANIMATIONS (Intersection Observer)
  ========================================= */
  const revealElements = document.querySelectorAll('.reveal');
  
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if(entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });

  revealElements.forEach(el => revealObserver.observe(el));

  /* =========================================
     4. WHATSAPP REDIRECTION
  ========================================= */
  const contactBtns = document.querySelectorAll('.contact-btn');
  contactBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      window.open('https://wa.me/213000000000', '_blank');
    });
  });

  /* =========================================
     5. LIVE SEARCH FILTER
  ========================================= */
  const searchInput = document.getElementById('searchInput');
  if(searchInput) {
    searchInput.addEventListener('keyup', () => {
      const input = searchInput.value.toLowerCase();
      const cards = document.querySelectorAll('.service-card');
      
      cards.forEach(card => {
        const name = card.getAttribute('data-name').toLowerCase();
        const desc = card.getAttribute('data-desc').toLowerCase();
        if(name.includes(input) || desc.includes(input)) {
          card.style.display = 'flex';
          card.style.opacity = '1';
        } else {
          card.style.display = 'none';
        }
      });
    });
  }

  /* =========================================
     6. BACKGROUND CANVAS (Neural Network)
  ========================================= */
  const canvas = document.getElementById('canvas-bg');
  const ctx = canvas.getContext('2d');
  let width, height, nodes;

  function initCanvas() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    nodes = [];
    const nodeCount = Math.floor((width * height) / 18000); 
    
    for(let i = 0; i < nodeCount; i++) {
      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        size: Math.random() * 1.5 + 1,
        colorType: Math.random() > 0.5 ? 'blue' : 'purple'
      });
    }
  }

  function drawWorkflows() {
    ctx.clearRect(0, 0, width, height);
    
    const isLight = document.body.classList.contains('light-mode');
    const colorBlue = isLight ? '#005bb5' : '#00f3ff';
    const colorPurple = isLight ? '#8100c6' : '#bc13fe';
    const connectionOpacity = isLight ? 0.08 : 0.15;
    const nodeOpacity = isLight ? 0.4 : 0.6;

    for(let i = 0; i < nodes.length; i++) {
      for(let j = i + 1; j < nodes.length; j++) {
        const dx = nodes[i].x - nodes[j].x;
        const dy = nodes[i].y - nodes[j].y;
        const dist = Math.sqrt(dx*dx + dy*dy);

        if (dist < 150) {
          ctx.beginPath();
          ctx.moveTo(nodes[i].x, nodes[i].y);
          ctx.lineTo(nodes[j].x, nodes[j].y);
          ctx.strokeStyle = nodes[i].colorType === 'blue' ? colorBlue : colorPurple;
          ctx.lineWidth = 0.8;
          ctx.globalAlpha = (1 - dist / 150) * connectionOpacity;
          ctx.stroke();
        }
      }
    }

    nodes.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      
      if(p.x < 0) p.x = width;
      if(p.x > width) p.x = 0;
      if(p.y < 0) p.y = height;
      if(p.y > height) p.y = 0;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fillStyle = p.colorType === 'blue' ? colorBlue : colorPurple;
      ctx.globalAlpha = nodeOpacity;
      ctx.fill();
    });

    requestAnimationFrame(drawWorkflows);
  }

  window.addEventListener('resize', initCanvas);
  initCanvas();
  drawWorkflows();

  /* =========================================
     7. AI CHATBOT SYSTEM WITH FREE TEXT INPUT
  ========================================= */
  const chatbotToggleBtn = document.getElementById('chatbotToggleBtn');
  const chatbotCloseBtn = document.getElementById('chatbotCloseBtn');
  const chatbotContainer = document.getElementById('chatbotContainer');
  const chatbotMessages = document.getElementById('chatbotMessages');
  const quickQuestions = document.querySelectorAll('.quick-question');
  
  const chatInput = document.getElementById('chatInput');
  const chatSendBtn = document.getElementById('chatSendBtn');

  // Toggle UI
  chatbotToggleBtn.addEventListener('click', () => chatbotContainer.classList.add('open'));
  chatbotCloseBtn.addEventListener('click', () => chatbotContainer.classList.remove('open'));

  // Knowledge Base (Predefined responses)
  const knowledgeBase = {
    tarifs: "Nos services commencent à 250 € pour une Landing Page. Nos packs complets vont jusqu'à 1 300 €. Vous pouvez retrouver tous les détails dans notre catalogue !",
    whatsapp: "L'Automation WhatsApp permet de connecter notre IA à votre numéro. Elle répond aux clients 24/7, gère le catalogue et effectue des relances automatiques.",
    landing: "Une Landing Page est optimisée pour convertir vos visiteurs (récupération de mails, ventes). Nous utilisons un design moderne et persuasif.",
    deploiement: "Le Cloud est idéal pour 99.9% de disponibilité en ligne. Le Local s'installe directement sur vos propres machines via Docker.",
    bonjour: "Bonjour ! Comment puis-je vous aider à automatiser votre entreprise aujourd'hui ?",
    merci: "Je vous en prie ! N'hésitez pas si vous avez d'autres questions."
  };

  function appendMessage(text, sender) {
    const msgDiv = document.createElement('div');
    msgDiv.className = `chat-message ${sender}`;
    msgDiv.innerText = text;
    chatbotMessages.appendChild(msgDiv);
    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
  }

  function simulateBotTyping(response) {
    // Disable input while bot types
    chatInput.disabled = true;
    chatSendBtn.disabled = true;

    setTimeout(() => {
      appendMessage(response, 'bot');
      chatInput.disabled = false;
      chatSendBtn.disabled = false;
      chatInput.focus();
    }, 800); // 800ms thought process
  }

  // Handle Quick Questions clicks
  quickQuestions.forEach(btn => {
    btn.addEventListener('click', () => {
      const questionText = btn.getAttribute('data-question');
      appendMessage(questionText, 'user');
      
      let response = "";
      if (questionText.includes("tarifs")) response = knowledgeBase.tarifs;
      else if (questionText.includes("WhatsApp")) response = knowledgeBase.whatsapp;
      
      simulateBotTyping(response);
    });
  });

  // Handle Custom User Input Analysis
  function processUserInput() {
    const text = chatInput.value.trim();
    if (!text) return;

    // Show user message
    appendMessage(text, 'user');
    chatInput.value = '';

    // Analyze intent based on keywords
    const lowerText = text.toLowerCase();
    let response = "";

    if (lowerText.includes("prix") || lowerText.includes("tarif") || lowerText.includes("coût") || lowerText.includes("combien")) {
      response = knowledgeBase.tarifs;
    } else if (lowerText.includes("whatsapp")) {
      response = knowledgeBase.whatsapp;
    } else if (lowerText.includes("bonjour") || lowerText.includes("salut") || lowerText.includes("hello") || lowerText.includes("hi") || lowerText.includes("hey")) {
      response = knowledgeBase.bonjour;
    } else if (lowerText.includes("merci") || lowerText.includes("thanks")) {
      response = knowledgeBase.merci;
    } else if (lowerText.includes("landing") || lowerText.includes("site")) {
      response = knowledgeBase.landing;
    } else if (lowerText.includes("cloud") || lowerText.includes("local") || lowerText.includes("hebergement")) {
      response = knowledgeBase.deploiement;
    } else {
      // Fallback response for unknown questions
      if (lowerText.length < 10 && !lowerText.includes(" ")) {
        response = "Je n'ai pas bien compris. Posez-moi une question sur nos tarifs, nos packs ou l'automation !";
      } else {
        response = "C'est une excellente question. Pour entrer dans ces détails techniques ou discuter de votre projet spécifique, je vous invite à nous contacter directement sur WhatsApp !";
      }
    }

    simulateBotTyping(response);
  }

  // Send button & Enter key listeners
  chatSendBtn.addEventListener('click', processUserInput);
  chatInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      processUserInput();
    }
  });

});
