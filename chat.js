(function () {
  'use strict';

  const chatMessages = document.getElementById('chat-messages');
  const chatInput = document.getElementById('chat-input');
  const sendButton = document.getElementById('chat-send');
  const suggestionChips = document.querySelectorAll('.suggestion-chip');

  // Populate glossary table
  const glossarioBody = document.getElementById('glossario-body');
  baseConhecimento.forEach(function (item) {
    if (item.glossario) {
      var row = document.createElement('tr');
      var cellTerm = document.createElement('td');
      var cellDef = document.createElement('td');
      cellTerm.textContent = item.glossario.termo;
      cellDef.textContent = item.glossario.definicao;
      row.appendChild(cellTerm);
      row.appendChild(cellDef);
      glossarioBody.appendChild(row);
    }
  });

  function normalizeText(text) {
    return text
      .toLowerCase()
      .trim()
      .replace(/\s+/g, ' ');
  }

  function levenshtein(a, b) {
    var matrix = [];
    for (var i = 0; i <= b.length; i++) {
      matrix[i] = [i];
    }
    for (var j = 0; j <= a.length; j++) {
      matrix[0][j] = j;
    }
    for (var i = 1; i <= b.length; i++) {
      for (var j = 1; j <= a.length; j++) {
        if (b.charAt(i - 1) === a.charAt(j - 1)) {
          matrix[i][j] = matrix[i - 1][j - 1];
        } else {
          matrix[i][j] = Math.min(
            matrix[i - 1][j - 1] + 1,
            matrix[i][j - 1] + 1,
            matrix[i - 1][j] + 1
          );
        }
      }
    }
    return matrix[b.length][a.length];
  }

  function similarity(a, b) {
    var maxLen = Math.max(a.length, b.length);
    if (maxLen === 0) return 1;
    return 1 - levenshtein(a, b) / maxLen;
  }

  function findBestAnswer(question) {
    var normalized = normalizeText(question);
    if (!normalized) return null;

    var bestMatch = { score: 0, entry: null };
    var candidates = [];

    baseConhecimento.forEach(function (entry) {
      var score = 0;

      entry.keywords.forEach(function (keyword) {
        var normalizedKeyword = normalizeText(keyword);

        // Exact keyword match (substring in the question)
        if (normalized.includes(normalizedKeyword)) {
          // Longer matches score higher (more specific)
          var matchScore = 2 + (normalizedKeyword.length / 100);
          if (matchScore > score) score = matchScore;
        }
        // Fuzzy match for typos
        else if (normalizedKeyword.length >= 5) {
          var sim = similarity(normalized, normalizedKeyword);
          if (sim > 0.75) {
            var fuzzyScore = sim * 1.5;
            if (fuzzyScore > score) score = fuzzyScore;
          }
        }
      });

      // Check if key topic word appears in question
      if (normalized.includes(entry.topic)) {
        score += 0.5;
      }

      if (score > bestMatch.score) {
        bestMatch = { score: score, entry: entry };
      }
      if (score > 0) {
        candidates.push({ score: score, entry: entry });
      }
    });

    // Return best match if score is meaningful enough
    if (bestMatch.entry && bestMatch.score >= 1.0) {
      return bestMatch.entry.resposta;
    }

    // If no strong match, return fallback
    return null;
  }

  function getFallbackResponse(question) {
    var suggestions = baseConhecimento
      .filter(function (e) { return e.glossario; })
      .slice(0, 6)
      .map(function (e) { return '• ' + e.glossario.termo; })
      .join('\n');

    return [
      'Hmm, não encontrei uma resposta exata para isso. Tente reformular sua pergunta ou use termos mais específicos.',
      '',
      'Posso te ajudar com estes e outros temas:',
      suggestions,
      '',
      'Ou digite "ajuda" para ver tudo que sei! 🙂'
    ].join('\n');
  }

  function appendMessage(text, sender) {
    var msgDiv = document.createElement('div');
    msgDiv.className = 'msg msg-' + sender;

    var avatar = document.createElement('div');
    avatar.className = 'msg-avatar';
    avatar.textContent = sender === 'bot' ? '🤖' : '🧑';

    var bubble = document.createElement('div');
    bubble.className = 'msg-bubble';
    bubble.textContent = text;

    msgDiv.appendChild(avatar);
    msgDiv.appendChild(bubble);
    chatMessages.appendChild(msgDiv);
    scrollToBottom();
    return bubble;
  }

  function appendTypingIndicator() {
    var msgDiv = document.createElement('div');
    msgDiv.className = 'msg msg-bot';
    msgDiv.id = 'typing-indicator';

    var avatar = document.createElement('div');
    avatar.className = 'msg-avatar';
    avatar.textContent = '🤖';

    var bubble = document.createElement('div');
    bubble.className = 'msg-bubble';
    var typing = document.createElement('div');
    typing.className = 'msg-typing';
    typing.innerHTML = '<span></span><span></span><span></span>';
    bubble.appendChild(typing);

    msgDiv.appendChild(avatar);
    msgDiv.appendChild(bubble);
    chatMessages.appendChild(msgDiv);
    scrollToBottom();
  }

  function removeTypingIndicator() {
    var indicator = document.getElementById('typing-indicator');
    if (indicator) indicator.remove();
  }

  function scrollToBottom() {
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  function handleUserMessage(text) {
    if (!text || !text.trim()) return;
    appendMessage(text, 'user');
    chatInput.value = '';
    sendButton.disabled = true;

    appendTypingIndicator();

    // Simulate "thinking" delay
    setTimeout(function () {
      removeTypingIndicator();
      var answer = findBestAnswer(text) || getFallbackResponse(text);
      appendMessage(answer, 'bot');
      sendButton.disabled = false;
      chatInput.focus();
    }, 600 + Math.random() * 500);
  }

  // Event listeners
  sendButton.addEventListener('click', function () {
    handleUserMessage(chatInput.value);
  });

  chatInput.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleUserMessage(chatInput.value);
    }
  });

  suggestionChips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      var prompt = chip.getAttribute('data-prompt');
      chatInput.value = prompt;
      handleUserMessage(prompt);
    });
  });

  // Auto-focus input on load
  chatInput.focus();
})();
