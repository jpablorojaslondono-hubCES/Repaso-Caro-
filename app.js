(() => {
  "use strict";

  const STORAGE_KEY = "cabinready.v1";
  const topics = [
    { id: "safety", icon: "◈", title: "Safety & security", time: "5 min", intro: "Safety is the foundation of every cabin crew role. Your job is to notice risks early, follow approved procedures, and help passengers feel calm and informed. In an interview, show that you take rules seriously and work as part of a team.", points: ["Follow your airline’s procedures and the aircraft commander’s instructions.", "Stay observant: check the cabin, equipment, and passenger needs.", "Use clear, calm language and report concerns promptly."], demo: ["Before boarding, check assigned safety equipment and report anything missing or damaged.", "Welcome passengers while observing the cabin and helping them stow belongings safely.", "Complete required checks using the airline checklist and confirm readiness with your team.", "If you notice a concern, communicate it clearly to the lead crew member and follow procedure."], sample: "Safety would always be my priority. I would stay calm, follow my airline’s approved procedures, communicate with my team, and support passengers as I have been trained.", practice: "What does passenger safety mean to you?" },
    { id: "service", icon: "♡", title: "Customer service", time: "4 min", intro: "Excellent service is thoughtful, consistent, and inclusive. Cabin crew balance warmth with the responsibility to apply policies fairly and protect everyone’s comfort.", points: ["Listen without interrupting; acknowledge what the passenger needs.", "Offer realistic options and explain next steps with empathy.", "Be attentive to passengers with different communication or accessibility needs."], demo: ["Approach with an open posture and introduce yourself if appropriate.", "Let the passenger explain, then reflect their concern: “I understand you’d prefer…”", "Explain what you can do and offer a practical option.", "Check back when possible, and let a colleague know if more support is needed."], sample: "I understand why that is disappointing. Let me check which options are available, and I’ll come back to update you.", practice: "How would you give a passenger excellent service?" },
    { id: "emergency", icon: "△", title: "Emergency response", time: "6 min", intro: "In an emergency, cabin crew rely on training, clear communication, and teamwork. Interview answers should emphasize staying composed and acting within your training and airline procedures.", points: ["Listen to instructions and follow the airline’s approved emergency procedures.", "Communicate in short, direct language appropriate to the situation.", "Coordinate with colleagues and keep passengers informed when it is safe to do so."], demo: ["Pause, assess what is happening, and alert the appropriate crew member.", "Follow the specific procedure and instructions you have been trained to use.", "Use clear, direct communication and work with your assigned team.", "Once safe, report what happened and follow the required post-event steps."], sample: "I would focus on staying calm, listening carefully to instructions, communicating clearly with the crew, and following the procedures I had been trained to use.", practice: "Tell me about a time you stayed calm under pressure." },
    { id: "communication", icon: "↗", title: "Communication & teamwork", time: "4 min", intro: "Cabin crew communicate across a diverse team and with passengers from many backgrounds. Strong communication is respectful, concise, and paired with active listening.", points: ["Use a calm, professional tone and plain language.", "Confirm important information rather than assuming it was understood.", "Share relevant updates with teammates and ask for help early."], demo: ["Get the other person’s attention respectfully.", "State the key information in a short, clear sentence.", "Listen to their response and check that you have understood each other.", "Agree on the next step and communicate it to the relevant team member."], sample: "I’ll take care of this passenger first. Could you help with the next row? I’ll update you as soon as I can.", practice: "Describe a time you worked well as part of a team." },
    { id: "interview", icon: "◎", title: "Interview essentials", time: "5 min", intro: "Interviewers are interested in your motivation, examples, and the way you reflect on experience. The STAR structure helps you give focused, memorable answers without sounding rehearsed.", points: ["Situation: give just enough context.", "Task: explain your responsibility or goal.", "Action: focus on what you personally did.", "Result: share the outcome and what you learned."], demo: ["Choose a real example that shows a skill relevant to cabin crew.", "Briefly set the scene and explain what was expected of you.", "Describe your own actions using “I” statements.", "End with a result and a reflection that connects to the role."], sample: "I’m interested in this role because [your honest reason]. In my experience with [real situation], I [your action]. That taught me [what you learned], which I would bring to passenger service and teamwork.", practice: "Why do you want to become a cabin crew member?" },
    { id: "english", icon: "Aa", title: "English & vocabulary", time: "4 min", intro: "Professional English does not need to be complicated. Aim for clear, polite language, and learn useful phrases you can adapt naturally in an interview and on board.", points: ["Could you please…? — a polite request.", "I’d be happy to help. — a warm offer of support.", "Let me check that for you. — a professional way to confirm information.", "I understand your concern. — a calm acknowledgement."], demo: ["Listen closely and identify what the person is asking.", "Acknowledge the request with a polite phrase.", "Explain what you can do in a clear, simple sentence.", "Check that the person knows what will happen next."], sample: "I understand your concern. Let me check that information for you, and I’ll let you know what I find.", practice: "How would you explain a delay to a passenger in a calm and polite way?" }
  ];

  const vocabularyCards = [
    { word: "Adaptable", spanish: "Adaptable / flexible", category: "Strengths", meaning: "Able to adjust calmly when plans, needs, or situations change.", example: "I’m adaptable, so I can stay helpful when priorities change." },
    { word: "Attentive", spanish: "Atento/a", category: "Strengths", meaning: "Carefully noticing what another person needs or how a situation is developing.", example: "I try to be attentive and notice when someone may need support." },
    { word: "Reliable", spanish: "Confiable / responsable", category: "Strengths", meaning: "Someone others can count on to do what they have agreed to do.", example: "My colleagues know they can rely on me to follow through." },
    { word: "Composed", spanish: "Sereno/a", category: "Strengths", meaning: "Calm and able to think clearly, especially under pressure.", example: "I stayed composed, listened carefully, and focused on the next step." },
    { word: "Empathetic", spanish: "Empático/a", category: "People skills", meaning: "Able to understand another person’s feelings and respond with care.", example: "I aim to be empathetic while still explaining what I can do." },
    { word: "Reassure", spanish: "Tranquilizar / dar confianza", category: "People skills", meaning: "To help someone feel calmer or more confident by listening and responding clearly.", example: "I listened to her concern and reassured her that I would check the information." },
    { word: "Acknowledge", spanish: "Reconocer / tomar en cuenta", category: "People skills", meaning: "To show that you have heard and understood a person or their concern.", example: "I acknowledged his frustration before explaining the available options." },
    { word: "Resolve", spanish: "Resolver", category: "People skills", meaning: "To work towards a practical solution to a problem or disagreement.", example: "I asked a few questions so I could help resolve the issue fairly." },
    { word: "Coordinate", spanish: "Coordinar", category: "Teamwork", meaning: "To organize actions or share information so people can work together.", example: "I coordinated with my teammate so we could support everyone efficiently." },
    { word: "Supportive", spanish: "Que brinda apoyo", category: "Teamwork", meaning: "Willing to help, encourage, or assist another person.", example: "I try to be supportive and offer help before being asked." },
    { word: "Communicate clearly", spanish: "Comunicarse con claridad", category: "Teamwork", meaning: "To share information in a direct, respectful way that is easy to understand.", example: "I communicate clearly and check that we agree on the next step." },
    { word: "Follow through", spanish: "Cumplir / dar seguimiento", category: "Teamwork", meaning: "To complete what you said you would do or check back as promised.", example: "I followed through by checking that the customer had received an update." },
    { word: "Prioritize", spanish: "Dar prioridad / priorizar", category: "On the job", meaning: "To decide what needs attention first, based on importance and urgency.", example: "I prioritize safety and communicate if I need extra support." },
    { word: "Situational awareness", spanish: "Conciencia de la situación", category: "On the job", meaning: "Noticing what is happening around you and recognizing when it may matter.", example: "Situational awareness helps me notice changing needs and share relevant information." },
    { word: "Procedure", spanish: "Procedimiento", category: "On the job", meaning: "An approved sequence of steps for doing a task; in aviation, follow your employer’s training.", example: "I would follow the approved procedure and ask the appropriate colleague if unsure." },
    { word: "Accommodate", spanish: "Atender / adaptarse a una necesidad", category: "On the job", meaning: "To help meet a person’s needs when it is appropriate and possible.", example: "I would listen and see how I could accommodate the request within policy." },
    { word: "Meaningful", spanish: "Significativo/a", category: "Results & reflection", meaning: "Important or valuable in a way that has a real effect.", example: "That experience taught me how meaningful a small act of kindness can be." },
    { word: "Take initiative", spanish: "Tomar la iniciativa", category: "Results & reflection", meaning: "To act helpfully without waiting to be told, while respecting your role and procedures.", example: "I took the initiative to ask my teammate what support would be most useful." },
    { word: "Resourceful", spanish: "Ingenioso/a / resolutivo/a", category: "Strengths", meaning: "Good at finding sensible ways forward when you have limited time or resources.", example: "I try to be resourceful while staying within policy and asking for support when needed." },
    { word: "Considerate", spanish: "Considerado/a", category: "Strengths", meaning: "Thoughtful about other people’s needs, feelings, or circumstances.", example: "I aim to be considerate of each passenger’s individual needs." },
    { word: "Tactful", spanish: "Diplomático/a", category: "Strengths", meaning: "Careful and respectful in the way you communicate, especially about a sensitive issue.", example: "I would address the concern tactfully and speak to the passenger respectfully." },
    { word: "Articulate", spanish: "Elocuente / capaz de expresarse con claridad", category: "Strengths", meaning: "Able to express ideas clearly and effectively.", example: "I can articulate my point clearly while still listening to other perspectives." },
    { word: "De-escalate", spanish: "Calmar una situación tensa", category: "People skills", meaning: "To help reduce tension in a difficult interaction through calm, respectful communication.", example: "I would listen without interrupting and speak calmly to help de-escalate the situation." },
    { word: "Clarify", spanish: "Aclarar", category: "People skills", meaning: "To make sure information or expectations are clear by asking or explaining.", example: "I would clarify the request before offering an answer." },
    { word: "Anticipate", spanish: "Anticipar / prever", category: "People skills", meaning: "To notice what may be needed next and prepare in a thoughtful way.", example: "I try to anticipate questions while remaining attentive to what the person actually asks." },
    { word: "Convey", spanish: "Transmitir / comunicar", category: "Teamwork", meaning: "To communicate an idea, message, or feeling to another person.", example: "I convey important information clearly so my team can coordinate." },
    { word: "Constructive feedback", spanish: "Comentarios constructivos", category: "Teamwork", meaning: "Specific, respectful feedback intended to help someone improve.", example: "I welcome constructive feedback because it helps me improve my work." },
    { word: "Consistent", spanish: "Constante / coherente", category: "Teamwork", meaning: "Behaving or performing reliably over time, rather than only occasionally.", example: "I aim to provide consistent service while adapting to each passenger." },
    { word: "Service recovery", spanish: "Recuperación del servicio / solución tras un problema", category: "On the job", meaning: "The steps taken to respond helpfully when a service problem has affected a customer.", example: "A good service recovery starts by listening and explaining realistic next steps." },
    { word: "Adhere to", spanish: "Cumplir con / respetar", category: "On the job", meaning: "To follow a rule, policy, or approved procedure.", example: "I understand the importance of adhering to my employer’s approved procedures." },
    { word: "Escalate a concern", spanish: "Comunicar una preocupación al nivel adecuado", category: "On the job", meaning: "To pass an issue to the appropriate person when it needs additional attention.", example: "If I were unsure or concerned, I would escalate it to the appropriate crew member." },
    { word: "Accountability", spanish: "Responsabilidad / rendición de cuentas", category: "On the job", meaning: "Taking responsibility for your actions, commitments, and mistakes.", example: "Accountability means being honest about a mistake and following the right steps to address it." },
    { word: "Demonstrate", spanish: "Demostrar", category: "Interview language", meaning: "To show a quality or ability through your actions or a specific example.", example: "I can demonstrate my teamwork through a real example from my previous role." },
    { word: "Reflect on", spanish: "Reflexionar sobre", category: "Interview language", meaning: "To think carefully about an experience and what it taught you.", example: "When I reflect on that situation, I can see how much clear communication mattered." },
    { word: "Contribute", spanish: "Contribuir / aportar", category: "Interview language", meaning: "To add something useful or valuable to a team or shared effort.", example: "I would contribute a calm attitude and a willingness to support my team." },
    { word: "A valuable learning experience", spanish: "Una experiencia de aprendizaje valiosa", category: "Interview language", meaning: "A natural way to describe a challenging or useful experience that helped you grow.", example: "Although it was challenging, it became a valuable learning experience." },
    { word: "I took responsibility for…", spanish: "Me hice responsable de…", category: "Interview language", meaning: "A clear phrase for explaining what you personally handled in a situation.", example: "I took responsibility for keeping the customer informed while my colleague checked the details." },
    { word: "As a result", spanish: "Como resultado", category: "Interview language", meaning: "A linking phrase that introduces the outcome of an action or situation.", example: "As a result, we agreed on a solution and the customer felt listened to." },
    { word: "What I learned from that was…", spanish: "Lo que aprendí de esa experiencia fue…", category: "Interview language", meaning: "A useful way to finish an example with reflection and personal learning.", example: "What I learned from that was the importance of checking understanding." },
    { word: "In a professional manner", spanish: "De manera profesional", category: "Interview language", meaning: "In a respectful, calm, and appropriate way at work.", example: "I would handle the conversation in a professional manner and follow the relevant policy." }
  ];

  const vocabularyQuiz = [
    { prompt: "“I can adjust when plans change. I’m…”", options: ["Reliable", "Adaptable", "Attentive", "Meaningful"], answer: 1, explanation: "Adaptable means able to adjust when things change." },
    { prompt: "“I noticed the passenger looked confused and asked if they needed help. I was…”", options: ["Attentive", "Composed", "Reliable", "Meaningful"], answer: 0, explanation: "Attentive means noticing what is happening and what someone may need." },
    { prompt: "“I showed that I understood the passenger’s concern before offering help.”", options: ["I prioritized the concern", "I coordinated the concern", "I acknowledged the concern", "I followed through the concern"], answer: 2, explanation: "Acknowledge a concern: show the person you heard and understood it." },
    { prompt: "“My colleague and I shared information and organized our next steps.”", options: ["We reassured", "We accommodated", "We resolved", "We coordinated"], answer: 3, explanation: "Coordinate means organize actions and information so people can work together." },
    { prompt: "“I said I would check back, and I did.”", options: ["I followed through", "I took initiative", "I stayed composed", "I accommodated"], answer: 0, explanation: "Follow through means complete what you promised or check back as agreed." },
    { prompt: "“I decided what needed attention first because it was most important.”", options: ["I acknowledged", "I prioritized", "I reassured", "I accommodated"], answer: 1, explanation: "Prioritize means decide what needs attention first." },
    { prompt: "“I listened and helped the person feel calmer.”", options: ["I coordinated them", "I resolved them", "I reassured them", "I followed them through"], answer: 2, explanation: "Reassure means help someone feel calmer or more confident." },
    { prompt: "“I acted helpfully without waiting to be asked, while staying within my role.”", options: ["I took initiative", "I stayed meaningful", "I was attentive", "I acknowledged"], answer: 0, explanation: "Take initiative means act helpfully without waiting, while respecting your role." }
  ];

  const spokenPhrases = [
    { english: "I understand why that would be frustrating. Let me see what options are available.", spanish: "Entiendo por qué eso puede ser frustrante. Déjame ver qué opciones hay.", focus: "Acknowledge a concern and offer a next step." },
    { english: "I’d be happy to help. Could you tell me a little more about what you need?", spanish: "Con gusto te ayudo. ¿Podrías contarme un poco más sobre lo que necesitas?", focus: "Offer help and ask a clear question." },
    { english: "Let me check that information so I can give you an accurate answer.", spanish: "Déjame verificar esa información para poder darte una respuesta precisa.", focus: "Be honest when you need to verify something." },
    { english: "I work well with a team because I communicate clearly and follow through.", spanish: "Trabajo bien en equipo porque me comunico con claridad y cumplo con mis responsabilidades.", focus: "Describe a strength in a natural way." },
    { english: "One strength I would bring is adaptability. For example, in my previous role…", spanish: "Una fortaleza que aportaría es la adaptabilidad. Por ejemplo, en mi puesto anterior…", focus: "Introduce a real interview example." },
    { english: "I stayed calm, listened carefully, and focused on what I could do next.", spanish: "Mantuve la calma, escuché atentamente y me enfoqué en el siguiente paso.", focus: "Describe how you responded under pressure." }
  ];

  const motivationLines = [
    ["Your experience already matters. Let’s find the English to tell its story.", "Tu experiencia ya tiene valor. Vamos a encontrar el inglés para contarla."],
    ["You do not need perfect English to express a thoughtful idea.", "No necesitas un inglés perfecto para expresar una idea valiosa."],
    ["Every word you practise is another way to let them know the real you.", "Cada palabra que practicas es otra forma de mostrar quién eres."],
    ["Take your time. Clear, honest English is stronger than a memorized script.", "Tómate tu tiempo. Un inglés claro y sincero vale más que un guion memorizado."],
    ["You are rebuilding a skill, not starting your story from zero.", "Estás recuperando una habilidad; tu historia no empieza de cero."],
    ["One phrase at a time. Your voice is getting stronger.", "Una frase a la vez. Tu voz se está haciendo más fuerte."],
    ["You belong in this room. Let your preparation remind you why.", "Mereces estar en esa entrevista. Deja que tu preparación te recuerde por qué."],
    ["Progress is not perfect. Progress is showing up again.", "El progreso no es perfección. El progreso es volver a intentarlo."],
    ["Trust your experience; the words will come with practice.", "Confía en tu experiencia; las palabras llegarán con la práctica."],
    ["Your English is growing, and your story is already yours.", "Tu inglés está creciendo, y tu historia ya es tuya."]
  ];

  const questionSets = {
    interview: [
      { category: "INTERVIEW QUESTION", title: "Why do you want to become a cabin crew member?", hint: "Tip: Connect your motivation to service, teamwork, and responsibility.", icon: "“" },
      { category: "INTERVIEW QUESTION", title: "Tell me about a time you handled a difficult customer.", hint: "Tip: Use STAR — explain what you did and what you learned.", icon: "“" },
      { category: "INTERVIEW QUESTION", title: "What does excellent customer service mean to you?", hint: "Tip: Share a simple example of how you put someone at ease.", icon: "“" },
      { category: "INTERVIEW QUESTION", title: "How do you stay calm when things get stressful?", hint: "Tip: Describe a real technique or example, not just “I stay calm.”", icon: "“" },
      { category: "INTERVIEW QUESTION", title: "What would you bring to our cabin crew team?", hint: "Tip: Choose two strengths and support them with examples.", icon: "“" },
      { category: "INTERVIEW QUESTION", title: "Tell me about a time you worked with people from different backgrounds.", hint: "Tip: Show respect, adaptability, and what you learned.", icon: "“" },
      { category: "INTERVIEW QUESTION", title: "How would you balance friendly service with following safety procedures?", hint: "Tip: Explain that service matters, while safety rules and approved procedures are not optional.", icon: "“" },
      { category: "INTERVIEW QUESTION", title: "What would you do if you noticed a potential safety concern?", hint: "Tip: Keep your answer at interview level: communicate with the right crew member and follow approved training.", icon: "“" }
    ],
    scenario: [
      { category: "CABIN SCENARIO", title: "A passenger is upset because their preferred meal is unavailable. How would you respond?", hint: "Think about listening, empathy, realistic options, and following onboard policy.", icon: "✳" },
      { category: "CABIN SCENARIO", title: "You notice a teammate is overwhelmed during a busy service. What would you do?", hint: "Think about teamwork, communication, and passenger needs.", icon: "✳" },
      { category: "CABIN SCENARIO", title: "A passenger seems anxious about flying and asks for reassurance. How could you help?", hint: "Think about listening, calm language, and appropriate support.", icon: "✳" },
      { category: "CABIN SCENARIO", title: "Two passengers disagree about a seating issue. How would you handle the conversation?", hint: "Think about impartiality, listening to both people, and airline procedures.", icon: "✳" },
      { category: "CABIN SCENARIO", title: "A passenger asks you a question and you are unsure of the correct answer. What do you do?", hint: "Think about being honest, checking information, and following up.", icon: "✳" },
      { category: "SAFETY SCENARIO", title: "You notice a potential safety concern while preparing the cabin. What would you do?", hint: "Explain how you would stay calm, alert the appropriate crew member, and follow your airline’s approved procedures. Do not guess at technical steps.", icon: "✳" },
      { category: "WELLBEING SCENARIO", title: "A passenger tells you they feel unwell. How would you respond?", hint: "Focus on empathy, promptly involving the appropriate crew, and following your training and airline procedures. Do not try to diagnose.", icon: "✳" },
      { category: "COMMUNICATION SCENARIO", title: "A passenger does not understand an instruction. How would you help?", hint: "Think about respectful language, checking understanding, and asking a colleague for support if needed.", icon: "✳" }
    ],
    vocabulary: [
      { category: "ENGLISH PRACTICE", title: "A passenger says, “I’m worried because this is my first flight.” What would you say to reassure them?", hint: "Try a warm acknowledgement, a simple offer of help, and clear language.", icon: "Aa" },
      { category: "ENGLISH PRACTICE", title: "Politely explain that you need to check some information before answering.", hint: "Try using: “Let me check that for you.”", icon: "Aa" },
      { category: "ENGLISH PRACTICE", title: "A passenger asks for assistance with their bag. Offer help in a professional way.", hint: "Try using: “I’d be happy to help.”", icon: "Aa" }
    ]
  };

  const initialVocabulary = () => ({ seen: [], cardIndex: 0, category: "All words", revealed: false, quizAnswers: {}, quizChecked: [], quizIndex: 0, answerDraft: "", answerReviewed: false, completed: false, speakIndex: 0, spokenPractised: [] });
  const initialState = () => ({ name: "", email: "", currentPage: "home", currentType: "interview", selectedTopic: "safety", completedTopics: [], expandedDemos: [], vocabulary: initialVocabulary(), motivationIndex: 0, practice: [], answers: {}, questionIndex: { interview: 0, scenario: 0, vocabulary: 0 } });
  let state;
  let saveStatusTimer;
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    state = saved && typeof saved === "object" ? { ...initialState(), ...saved } : initialState();
    if (!Array.isArray(state.completedTopics)) state.completedTopics = [];
    state.completedTopics = [...new Set(state.completedTopics.filter(id => topics.some(topic => topic.id === id)))];
    if (!Array.isArray(state.expandedDemos)) state.expandedDemos = [];
    state.expandedDemos = [...new Set(state.expandedDemos.filter(id => topics.some(topic => topic.id === id)))];
    if (!Array.isArray(state.practice)) state.practice = [];
    state.practice = state.practice.filter(session => session && typeof session === "object" && typeof session.title === "string" && typeof session.answer === "string")
      .map((session, index) => ({
        ...session,
        id: typeof session.id === "string" ? session.id : `restored-${index}`,
        type: Object.hasOwn(questionSets, session.type) ? session.type : "interview",
        typeLabel: typeof session.typeLabel === "string" ? session.typeLabel : "Interview Q&A",
        date: typeof session.date === "string" ? session.date : new Date(0).toISOString(),
        confidence: Number.isInteger(session.confidence) && session.confidence >= 1 && session.confidence <= 5 ? session.confidence : null,
        hasRecording: Boolean(session.hasRecording)
      }));
    if (!state.answers || typeof state.answers !== "object" || Array.isArray(state.answers)) state.answers = {};
    if (!state.vocabulary || typeof state.vocabulary !== "object") state.vocabulary = initialVocabulary();
    state.vocabulary = { ...initialVocabulary(), ...state.vocabulary };
    state.vocabulary.seen = [...new Set((Array.isArray(state.vocabulary.seen) ? state.vocabulary.seen : []).filter(index => Number.isInteger(index) && index >= 0 && index < vocabularyCards.length))];
    const categories = ["All words", ...new Set(vocabularyCards.map(card => card.category))];
    state.vocabulary.category = categories.includes(state.vocabulary.category) ? state.vocabulary.category : "All words";
    state.vocabulary.quizChecked = [...new Set((Array.isArray(state.vocabulary.quizChecked) ? state.vocabulary.quizChecked : []).filter(index => Number.isInteger(index) && index >= 0 && index < vocabularyQuiz.length))];
    state.vocabulary.quizAnswers = state.vocabulary.quizAnswers && typeof state.vocabulary.quizAnswers === "object" && !Array.isArray(state.vocabulary.quizAnswers) ? state.vocabulary.quizAnswers : {};
    state.vocabulary.quizAnswers = Object.fromEntries(Object.entries(state.vocabulary.quizAnswers).filter(([index, answer]) => Number.isInteger(Number(index)) && Number(index) >= 0 && Number(index) < vocabularyQuiz.length && Number.isInteger(answer) && answer >= 0 && answer < 4));
    const savedCardIndex = Number(state.vocabulary.cardIndex);
    state.vocabulary.cardIndex = Number.isInteger(savedCardIndex) && savedCardIndex >= 0 ? savedCardIndex % vocabularyCards.length : 0;
    const savedQuizIndex = Number(state.vocabulary.quizIndex);
    state.vocabulary.quizIndex = Number.isInteger(savedQuizIndex) && savedQuizIndex >= 0 ? savedQuizIndex % vocabularyQuiz.length : 0;
    state.vocabulary.answerDraft = typeof state.vocabulary.answerDraft === "string" ? state.vocabulary.answerDraft.slice(0, 4000) : "";
    state.vocabulary.answerReviewed = Boolean(state.vocabulary.answerReviewed) && state.vocabulary.answerDraft.trim().split(/\s+/).filter(Boolean).length >= 15;
    state.vocabulary.completed = state.vocabulary.seen.length === vocabularyCards.length && state.vocabulary.quizChecked.length === vocabularyQuiz.length && state.vocabulary.answerReviewed;
    state.vocabulary.mode = ["cards", "quiz", "builder", "speak"].includes(state.vocabulary.mode) ? state.vocabulary.mode : "cards";
    state.vocabulary.revealed = Boolean(state.vocabulary.revealed);
    state.vocabulary.spokenPractised = [...new Set((Array.isArray(state.vocabulary.spokenPractised) ? state.vocabulary.spokenPractised : []).filter(index => Number.isInteger(index) && index >= 0 && index < spokenPhrases.length))];
    const savedSpeakIndex = Number(state.vocabulary.speakIndex);
    state.vocabulary.speakIndex = Number.isInteger(savedSpeakIndex) && savedSpeakIndex >= 0 ? savedSpeakIndex % spokenPhrases.length : 0;
    const savedMotivationIndex = Number(state.motivationIndex);
    state.motivationIndex = Number.isInteger(savedMotivationIndex) && savedMotivationIndex >= 0 ? savedMotivationIndex % motivationLines.length : 0;
    if (!state.questionIndex || typeof state.questionIndex !== "object") state.questionIndex = initialState().questionIndex;
    for (const type of Object.keys(questionSets)) {
      const index = Number(state.questionIndex[type]);
      state.questionIndex[type] = Number.isInteger(index) && index >= 0 ? index % questionSets[type].length : 0;
    }
    if (typeof state.name !== "string") state.name = "";
    if (typeof state.email !== "string") state.email = "";
    if (!topics.some(topic => topic.id === state.selectedTopic)) state.selectedTopic = "safety";
  } catch (error) {
    console.error("Could not load saved CabinReady progress:", error);
    state = initialState();
  }
  let currentType = Object.hasOwn(questionSets, state.currentType) ? state.currentType : "interview";
  state.currentType = currentType;
  let toastTimer;
  let mediaRecorder = null;
  let recordedChunks = [];
  let pendingRecording = null;
  let previewUrl = null;
  const audioUrls = new Map();
  let audioDbPromise;

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const escapeHtml = value => String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
  const save = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      $("#save-label").textContent = "Saved just now";
      clearTimeout(saveStatusTimer);
      saveStatusTimer = setTimeout(() => {
        $("#save-label").textContent = "Saved on this device";
      }, 2500);
    } catch (error) {
      console.error("Could not save CabinReady progress:", error);
      $("#save-label").textContent = "Save unavailable";
      clearTimeout(saveStatusTimer);
      showToast("Your browser could not save this update.");
    }
  };
  const showToast = message => {
    const toast = $("#toast");
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
  };
  const showMotivation = () => {
    const [english, spanish] = motivationLines[state.motivationIndex % motivationLines.length];
    $("#motivation-english").textContent = english;
    $("#motivation-spanish").textContent = spanish;
    state.motivationIndex = (state.motivationIndex + 1) % motivationLines.length;
  };
  const rotateMotivation = () => {
    showMotivation();
    save();
  };
  const openAudioDb = () => {
    if (!window.indexedDB) return Promise.reject(new Error("This browser does not support saved audio."));
    if (!audioDbPromise) {
      audioDbPromise = new Promise((resolve, reject) => {
        const request = indexedDB.open("cabinready-audio", 1);
        request.onupgradeneeded = () => request.result.createObjectStore("recordings");
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error || new Error("Could not open audio storage."));
      });
    }
    return audioDbPromise;
  };
  const saveRecording = async (id, blob) => {
    const db = await openAudioDb();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction("recordings", "readwrite");
      transaction.objectStore("recordings").put(blob, id);
      transaction.oncomplete = resolve;
      transaction.onerror = () => reject(transaction.error || new Error("Could not save this recording."));
      transaction.onabort = () => reject(transaction.error || new Error("Audio save was cancelled."));
    });
  };
  const getRecording = async id => {
    const db = await openAudioDb();
    return new Promise((resolve, reject) => {
      const request = db.transaction("recordings", "readonly").objectStore("recordings").get(id);
      request.onsuccess = () => resolve(request.result || null);
      request.onerror = () => reject(request.error || new Error("Could not load this recording."));
    });
  };
  const clearRecordingStore = async () => {
    if (!window.indexedDB) return;
    const db = await openAudioDb();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction("recordings", "readwrite");
      transaction.objectStore("recordings").clear();
      transaction.oncomplete = resolve;
      transaction.onerror = () => reject(transaction.error || new Error("Could not clear audio storage."));
      transaction.onabort = () => reject(transaction.error || new Error("Audio reset was cancelled."));
    });
  };
  const activeTopic = () => topics.find(topic => topic.id === state.selectedTopic) || topics[0];
  const initials = () => (state.name.trim().charAt(0) || "G").toUpperCase();
  const goTo = page => {
    const known = ["home", "vocabulary", "learn", "practice", "progress", "profile"];
    if (!known.includes(page)) page = "home";
    if (mediaRecorder?.state === "recording" && page !== "practice") mediaRecorder.stop();
    state.currentPage = page;
    $$(".page").forEach(section => section.classList.toggle("active", section.id === `page-${page}`));
    $$("[data-page]").forEach(button => button.classList.toggle("active", button.dataset.page === page));
    $("#page-label").textContent = page.charAt(0).toUpperCase() + page.slice(1);
    if (page === "vocabulary") renderVocabulary();
    if (page === "progress") renderProgress();
    if (page === "profile") renderProfile();
    showMotivation();
    save();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const renderProfileBadge = () => {
    const name = state.name.trim() || "Guest learner";
    $("#sidebar-name").textContent = name;
    $("#sidebar-avatar").textContent = initials();
    $("#top-avatar").textContent = initials();
    $("#profile-avatar").textContent = initials();
    $("#profile-heading").textContent = name;
  };

  const renderHome = () => {
    const count = state.completedTopics.length;
    const latestRating = [...state.practice].reverse().find(session => Number.isInteger(session.confidence));
    $("#home-title").innerHTML = `Ready for your<br>next big <span>takeoff?</span>`;
    $(".welcome-copy p").textContent = `${state.name ? `Hi ${state.name.trim()}, a little practice today` : "A little practice today"} can make all the difference tomorrow. Let’s get you interview-ready.`;
    $("#stat-topics").textContent = count;
    $("#topic-progress").style.width = `${Math.min(100, count / topics.length * 100)}%`;
    $("#stat-sessions").textContent = state.practice.length;
    $("#stat-confidence").textContent = latestRating ? latestRating.confidence : "—";
    $("#confidence-suffix").textContent = latestRating ? " / 5" : "";
    $("#confidence-foot").textContent = latestRating ? "Your own reflection after practice" : "Rate how your first answer felt";
    const vocab = state.vocabulary;
    const vocabDone = vocab.completed;
    const heroContinue = $(".welcome-copy [data-page]");
    heroContinue.dataset.page = vocabDone ? "learn" : "vocabulary";
    heroContinue.innerHTML = vocabDone ? "Continue learning <span>→</span>" : "Start with English warm-up <span>→</span>";
    $("#home-vocabulary-eyebrow").textContent = vocabDone ? "ENGLISH WARM-UP · READY WHEN YOU NEED IT" : "YOUR ENGLISH WARM-UP · A GOOD PLACE TO START";
    $("#home-vocabulary-title").textContent = vocabDone ? "Your English warm-up is ready whenever you want it." : "Find the words for the person you already are.";
    $("#home-vocabulary-description").textContent = vocabDone
      ? "Revisit vocabulary cards, active recall, phrase building, or speaking practice. Then carry those words into your interview answers."
      : "Not a beginner course: refresh and expand role-specific English with vocabulary cards, active recall, phrase building, and speaking practice.";
    $("#home-vocabulary-button").innerHTML = vocabDone ? "Review English warm-up <span>→</span>" : "Start English warm-up <span>→</span>";
    $("#home-vocabulary-progress").textContent = vocabDone
      ? `${vocab.seen.length} of ${vocabularyCards.length} words · warm-up complete`
      : `${vocab.seen.length} of ${vocabularyCards.length} words explored`;
    $("#home-vocabulary-redo").hidden = !vocabDone;
    const next = (topics.find(topic => topic.id === state.selectedTopic && !state.completedTopics.includes(topic.id)) || topics.find(topic => !state.completedTopics.includes(topic.id))) || topics[0];
    $("#focus-title").textContent = next.title;
    $("#focus-description").textContent = next.intro.split(".")[0] + ".";
    $("#focus-progress").textContent = state.completedTopics.includes(next.id) ? "REVISIT LESSON" : count ? `${count} OF ${topics.length} TOPICS COMPLETE` : "START HERE";
    $("#home-path").innerHTML = topics.slice(0, 3).map(topic => `<button class="path-card" data-topic="${topic.id}" type="button" aria-label="Open ${escapeHtml(topic.title)} lesson"><span class="path-card-top"><span class="path-symbol">${topic.icon}</span>${state.completedTopics.includes(topic.id) ? '<span class="path-check" aria-label="Completed">✓</span>' : `<small>${topic.time}</small>`}</span><strong>${escapeHtml(topic.title)}</strong><small>${state.completedTopics.includes(topic.id) ? "Completed · review anytime" : "Learn the essentials"}</small></button>`).join("");
  };

  const renderTopicList = () => {
    $("#topic-list").innerHTML = topics.map(topic => `<button class="topic-button ${topic.id === state.selectedTopic ? "active" : ""}" data-topic="${topic.id}" aria-current="${topic.id === state.selectedTopic ? "true" : "false"}"><span class="topic-symbol">${topic.icon}</span><span><strong>${escapeHtml(topic.title)}</strong><small>${topic.time} · explanation + demo</small></span>${state.completedTopics.includes(topic.id) ? '<span class="topic-done" aria-label="Completed">✓</span>' : ""}</button>`).join("");
    renderLesson();
  };

  const currentVocabIndices = () => vocabularyCards.map((card, index) => ({ card, index }))
    .filter(({ card }) => state.vocabulary.category === "All words" || card.category === state.vocabulary.category)
    .map(({ index }) => index);

  const renderVocabularyProgress = () => {
    const progress = state.vocabulary;
    const seenCount = progress.seen.length;
    const quizDone = progress.quizChecked.length;
    const percent = Math.round(((seenCount / vocabularyCards.length) + (quizDone / vocabularyQuiz.length) + Number(progress.answerReviewed)) / 3 * 100);
    $("#vocab-progress-text").textContent = progress.completed
      ? `Warm-up complete · ${seenCount} words explored · ${quizDone}/${vocabularyQuiz.length} recall questions`
      : `${seenCount} of ${vocabularyCards.length} words · ${quizDone} of ${vocabularyQuiz.length} recall questions · ${progress.answerReviewed ? "phrase built" : "phrase to build"}`;
    $("#vocab-progress-title").textContent = progress.completed ? "Look at the ground you’ve covered" : "Your warm-up, at your pace";
    $("#vocab-progress-fill").style.width = `${percent}%`;
    $("#vocab-progress-bar").setAttribute("aria-valuenow", String(percent));
    $("#vocab-progress-bar").setAttribute("aria-valuetext", $("#vocab-progress-text").textContent);
  };

  const renderVocabularyCard = () => {
    const indices = currentVocabIndices();
    if (!indices.length) return;
    const cardIndex = indices.includes(state.vocabulary.cardIndex) ? state.vocabulary.cardIndex : indices[0];
    state.vocabulary.cardIndex = cardIndex;
    const card = vocabularyCards[cardIndex];
    const position = indices.indexOf(cardIndex);
    $("#vocab-card-counter").textContent = `${position + 1} / ${indices.length}`;
    $("#vocab-card-category").textContent = card.category.toUpperCase();
    $("#vocab-card-word").textContent = card.word;
    $("#vocab-card-prompt").hidden = state.vocabulary.revealed;
    $("#vocab-card-reveal").hidden = !state.vocabulary.revealed;
    $("#vocab-card-spanish").textContent = card.spanish;
    $("#vocab-card-definition").textContent = card.meaning;
    $("#vocab-card-example").innerHTML = `<span>IN A SENTENCE</span> “${escapeHtml(card.example)}”`;
    $("#vocab-flashcard").setAttribute("aria-label", state.vocabulary.revealed ? `${card.word}: ${card.meaning}` : `Reveal the meaning of ${card.word}`);
    $("#vocab-card-seen").textContent = `${state.vocabulary.seen.length} of ${vocabularyCards.length} explored`;
    $("#vocab-previous").disabled = position === 0;
    $("#vocab-next").textContent = position === indices.length - 1 ? "Finish this set ✓" : "I know this one · Next →";
  };

  const renderVocabularyQuiz = () => {
    const index = state.vocabulary.quizIndex;
    const question = vocabularyQuiz[index];
    const checked = state.vocabulary.quizChecked.includes(index);
    $("#vocab-quiz-counter").textContent = `${index + 1} / ${vocabularyQuiz.length}`;
    $("#vocab-quiz-question").textContent = question.prompt;
    $("#vocab-quiz-options").innerHTML = question.options.map((option, optionIndex) => {
      const selected = Number(state.vocabulary.quizAnswers[index]) === optionIndex;
      const correct = checked && optionIndex === question.answer;
      const incorrect = checked && selected && !correct;
      return `<button type="button" class="vocab-option ${selected ? "selected" : ""} ${correct ? "correct" : ""} ${incorrect ? "incorrect" : ""}" data-quiz-option="${optionIndex}" aria-pressed="${selected}" ${checked ? "disabled" : ""}><span class="vocab-option-letter">${String.fromCharCode(65 + optionIndex)}</span><span>${escapeHtml(option)}</span>${correct ? '<span aria-label="Correct">✓</span>' : incorrect ? '<span aria-label="Selected">↻</span>' : ""}</button>`;
    }).join("");
    const response = $("#vocab-quiz-feedback");
    response.hidden = !checked;
    response.textContent = checked
      ? `${Number(state.vocabulary.quizAnswers[index]) === question.answer ? "That’s right." : "Not this one, and that’s how recall gets stronger."} ${question.explanation}`
      : "";
    $("#vocab-quiz-check").hidden = checked;
    $("#vocab-quiz-check").disabled = state.vocabulary.quizAnswers[index] === undefined;
    $("#vocab-quiz-next").hidden = !checked;
    $("#vocab-quiz-next").textContent = index === vocabularyQuiz.length - 1 ? "Finish recall quiz ✓" : "Next question →";
    const correctCount = state.vocabulary.quizChecked.filter(checkedIndex => Number(state.vocabulary.quizAnswers[checkedIndex]) === vocabularyQuiz[checkedIndex].answer).length;
    $("#vocab-quiz-score").textContent = `${correctCount} of ${state.vocabulary.quizChecked.length} checked correctly · keep learning`;
  };

  const renderVocabularySpeak = () => {
    const phrase = spokenPhrases[state.vocabulary.speakIndex];
    $("#vocab-speak-select").innerHTML = spokenPhrases.map((item, index) => `<option value="${index}">${escapeHtml(item.focus)}</option>`).join("");
    $("#vocab-speak-select").value = String(state.vocabulary.speakIndex);
    $("#vocab-speak-phrase").textContent = `“${phrase.english}”`;
    $("#vocab-speak-translation").textContent = `${phrase.spanish} · ${phrase.focus}`;
    $("#vocab-speak-status").textContent = state.vocabulary.spokenPractised.includes(state.vocabulary.speakIndex)
      ? "✓ You practised this phrase. You can repeat it whenever you like."
      : "Listen to the model, then say your own version aloud.";
  };

  const checkVocabularyCompletion = () => {
    const progress = state.vocabulary;
    const done = progress.seen.length === vocabularyCards.length
      && progress.quizChecked.length === vocabularyQuiz.length
      && progress.answerReviewed;
    if (done && !progress.completed) {
      progress.completed = true;
      showMotivation();
      showToast("Warm-up complete. ¡Lo hiciste! You earned this next step.");
    }
    if (!done && progress.completed) progress.completed = false;
    $("#vocab-finish").hidden = !progress.completed;
    renderVocabularyProgress();
    renderHome();
    if (progress.completed) renderProgress();
    save();
  };

  const renderVocabulary = () => {
    const categories = ["All words", ...new Set(vocabularyCards.map(card => card.category))];
    $("#vocab-category-filter").innerHTML = categories.map(category => `<button type="button" class="vocab-filter ${state.vocabulary.category === category ? "active" : ""}" data-vocab-category="${escapeHtml(category)}" aria-pressed="${state.vocabulary.category === category}">${escapeHtml(category)}</button>`).join("");
    $$(".vocab-method").forEach(button => {
      const active = button.dataset.vocabMode === (state.vocabulary.mode || "cards");
      button.classList.toggle("active", active);
      button.setAttribute("aria-selected", String(active));
      button.tabIndex = active ? 0 : -1;
    });
    const selectedMode = state.vocabulary.mode || "cards";
    ["cards", "quiz", "builder", "speak"].forEach(mode => { $(`#vocab-mode-${mode}`).hidden = mode !== selectedMode; });
    renderVocabularyCard();
    renderVocabularyQuiz();
    $("#vocab-answer").value = state.vocabulary.answerDraft;
    const wordCount = state.vocabulary.answerDraft.trim() ? state.vocabulary.answerDraft.trim().split(/\s+/).length : 0;
    $("#vocab-answer-count").textContent = `${wordCount} words · saved automatically`;
    $("#vocab-answer-feedback").hidden = !state.vocabulary.answerReviewed;
    if (state.vocabulary.answerReviewed) {
      $("#vocab-answer-feedback").textContent = "Reflection saved. Read your answer aloud once. Does it sound like you, and does it describe something that really happened?";
    }
    renderVocabularySpeak();
    $("#vocab-finish").hidden = !state.vocabulary.completed;
    renderVocabularyProgress();
  };

  const renderLesson = () => {
    const topic = activeTopic();
    const demoOpen = state.expandedDemos.includes(topic.id);
    $("#lesson-content").innerHTML = `<div class="lesson-header"><span class="lesson-hero-icon">${topic.icon}</span><div><div class="eyebrow">THE ESSENTIALS · ${topic.time.toUpperCase()}</div><h2>${escapeHtml(topic.title)}</h2></div></div>
      <div class="lesson-body"><h3>First, the big picture</h3><p>${escapeHtml(topic.intro)}</p><h3>What to keep in mind</h3><ul>${topic.points.map(point => `<li>${escapeHtml(point)}</li>`).join("")}</ul><p class="study-note"><strong>Important:</strong> This is interview preparation, not operational or safety training. Real procedures vary by airline and aircraft; follow your employer’s approved training and instructions.</p></div>
      <button class="demo-toggle ${demoOpen ? "open" : ""}" id="demo-toggle" aria-expanded="${demoOpen}"><span class="demo-play">▶</span><span><strong>Now, see it step by step</strong><small>A practical walkthrough for this skill</small></span><span class="chevron">⌄</span></button>
      <div class="demo-steps ${demoOpen ? "visible" : ""}" id="demo-steps"><ol>${topic.demo.map(step => `<li>${escapeHtml(step)}</li>`).join("")}</ol><div class="lesson-example"><strong>Example wording to adapt — use your own experience and voice</strong><p>${escapeHtml(topic.sample)}</p></div></div>
      <div class="lesson-actions"><span class="lesson-complete ${state.completedTopics.includes(topic.id) ? "done" : ""}" id="lesson-status">${state.completedTopics.includes(topic.id) ? "✓ Lesson completed" : "Take it at your own pace"}</span><button class="button ${state.completedTopics.includes(topic.id) ? "button-outline" : "button-dark"}" id="complete-lesson">${state.completedTopics.includes(topic.id) ? "Completed ✓" : "Mark as complete"} <span>→</span></button></div>`;
  };

  const currentQuestion = () => {
    const list = questionSets[currentType];
    const index = Number(state.questionIndex[currentType] || 0) % list.length;
    return { question: list[index], index };
  };
  const renderQuestion = () => {
    pendingRecording = null;
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    previewUrl = null;
    const { question, index } = currentQuestion();
    $$(".segment").forEach(button => button.classList.toggle("active", button.dataset.practiceType === currentType));
    $("#practice-category").textContent = question.category;
    $("#question-number").textContent = `QUESTION ${index + 1} OF ${questionSets[currentType].length}`;
    $("#question-icon").textContent = question.icon;
    $("#question-text").textContent = question.title;
    $("#question-hint").textContent = question.hint;
    const key = `${currentType}:${index}`;
    $("#answer-input").value = state.answers[key] || "";
    $("#feedback-box").hidden = true;
    $("#feedback-box").innerHTML = "";
    $("#record-status").textContent = "";
    updateWordCount();
  };
  const updateWordCount = () => {
    const text = $("#answer-input").value.trim();
    const words = text ? text.split(/\s+/).length : 0;
    $("#word-count").textContent = `${words} ${words === 1 ? "word" : "words"}`;
  };
  const reviewAnswer = (type, text, question) => {
    const lower = text.toLowerCase();
    const behavioralQuestion = /\b(tell me about|describe a time|time you|a situation where|give me an example|when have you)\b/i.test(question);
    const serviceQuestion = /\b(customer service|excellent service)\b/i.test(question);
    const strengthsQuestion = /\b(what would you bring|your strengths|your strength)\b/i.test(question);
    let checks;
    if (type === "scenario") {
      checks = [
        { label: "Acknowledge the passenger and listen", found: /\b(listen|hear|understand|acknowledge|concern|upset|sorry)\w*\b/.test(lower) },
        { label: "Offer a realistic option within policy", found: /\b(option|offer|can do|available|policy|procedure|check|confirm|alternative)\w*\b/.test(lower) },
        { label: "Communicate or involve the right teammate", found: /\b(tell|inform|communicat|ask|colleague|team|supervisor|lead|report)\w*\b/.test(lower) },
        { label: "Check the outcome or follow up", found: /\b(follow up|check back|make sure|ensure|resolve|afterwards|next step)\w*\b/.test(lower) }
      ];
    } else if (type === "vocabulary") {
      checks = [
        { label: "Use a polite, professional phrase", found: /\b(please|thank you|happy to help|assist|certainly|let me|may i|i'd be glad|i would be happy)\b/.test(lower) },
        { label: "Acknowledge what the passenger needs", found: /\b(understand|hear|concern|help|need|request|first flight|worr|sorry)\w*\b/.test(lower) },
        { label: "Explain a clear next step", found: /\b(check|confirm|find out|come back|let you know|next|help you|i will|i'll)\w*\b/.test(lower) }
      ];
    } else if (behavioralQuestion) {
      checks = [
      { label: "Give a specific example and context", found: /\b(for example|for instance|once|when i|in my (previous|last|current)|there was a time|a situation)\b/.test(lower) },
      { label: "Explain what you personally did", found: /\b(i (?:would|will|did|made|asked|listened|helped|explained|checked|worked|stayed|offered|decided|spoke|supported|communicated|took|learned))\b/.test(lower) },
      { label: "Share the result or what you learned", found: /\b(result|learned|realized|improved|outcome|afterwards|because|which meant|so that)\b/.test(lower) },
      { label: "Connect your example to the role", found: /\b(passenger|customer|service|team|colleague|safety|communicat|care|support)\w*\b/.test(lower) }
      ];
    } else if (serviceQuestion) {
      checks = [
        { label: "Explain what good service means to you", found: /\b(respect|listen|understand|help|care|attentive|thoughtful|inclusive|needs|experience)\w*\b/.test(lower) },
        { label: "Describe how you would respond to a passenger", found: /\b(passenger|customer|guest|person|people)\w*\b/.test(lower) },
        { label: "Include a practical example or action", found: /\b(for example|for instance|i would|i will|i (?:listen|ask|offer|check|help|make|ensure))\b/.test(lower) }
      ];
    } else if (strengthsQuestion) {
      checks = [
        { label: "Name a genuine strength", found: /\b(patient|calm|adaptable|reliable|responsible|friendly|empathetic|organised|organized|communicat|teamwork|service|strength)\w*\b/.test(lower) },
        { label: "Support it with a real example", found: /\b(for example|for instance|once|when i|in my|my experience|i have)\b/.test(lower) },
        { label: "Connect it to cabin crew responsibilities", found: /\b(passenger|customer|service|team|colleague|safety|communicat|care|support)\w*\b/.test(lower) }
      ];
    } else {
      checks = [
        { label: "Give a personal, specific reason", found: /\b(i (?:want|wanted|enjoy|love|value|believe)|my (?:experience|strength|goal|interest)|because)\b/.test(lower) },
        { label: "Connect your motivation to service or people", found: /\b(passenger|customer|service|help|care|people|guest|support)\w*\b/.test(lower) },
        { label: "Mention responsibility, safety, or teamwork", found: /\b(safety|responsib|team|reliable|communicat|calm|trust)\w*\b/.test(lower) },
        { label: "Use a natural example or detail from your experience", found: /\b(for example|for instance|in my|when i|my experience|i have)\b/.test(lower) }
      ];
    }
    return { checks };
  };

  const renderProgress = () => {
    const ratedSessions = state.practice.filter(session => Number.isInteger(session.confidence) && session.confidence >= 1 && session.confidence <= 5);
    const sessions = ratedSessions.slice(-7);
    const avg = ratedSessions.length ? (ratedSessions.reduce((sum, session) => sum + session.confidence, 0) / ratedSessions.length).toFixed(1) : null;
    $("#progress-sessions").textContent = state.practice.length;
    $("#average-confidence").textContent = avg === null ? "—" : avg;
    $("#confidence-average-suffix").textContent = avg === null ? "" : " / 5";
    $("#confidence-count").textContent = ratedSessions.length ? `Your rating across ${ratedSessions.length} ${ratedSessions.length === 1 ? "practice" : "practices"}` : "Rate an answer to start your trend";
    $("#progress-topics").textContent = state.completedTopics.length;
    const chart = $("#confidence-chart");
    chart.innerHTML = sessions.length ? sessions.map((session, index) => {
      const date = new Date(session.date);
      const label = Number.isNaN(date.getTime()) ? "—" : date.toLocaleDateString(undefined, { month: "short", day: "numeric" });
      return `<div class="chart-column" aria-label="${label}: your confidence rating was ${session.confidence} out of 5"><div class="chart-bar ${index === sessions.length - 1 ? "latest" : ""}" style="height:${session.confidence * 20}%" data-score="${session.confidence}/5"></div><span class="chart-label">${escapeHtml(label)}</span></div>`;
    }).join("") : '<span class="chart-empty">After a practice, rate how confident you felt to see your personal trend.</span>';
    if (state.practice.length) {
      const last = state.practice[state.practice.length - 1];
      if (Number.isInteger(last.confidence) && last.confidence <= 2) {
        $("#recommendation-title").textContent = "Practise one small part at a time.";
        $("#recommendation-text").textContent = "Choose one writing cue from your last review, add it to your answer, then try saying the answer aloud at your own pace.";
      } else {
        $("#recommendation-title").textContent = "Keep building your interview examples.";
        $("#recommendation-text").textContent = "Try another question using a real example. For past-experience questions, STAR can help you keep the answer focused.";
      }
    }
    const recent = [...state.practice].reverse().slice(0, 6);
    $("#practice-history").innerHTML = recent.length ? recent.map(session => {
      const date = new Date(session.date);
      const id = escapeHtml(session.id);
      const confidence = Number.isInteger(session.confidence) ? `Your confidence: ${session.confidence}/5` : "Not rated";
      return `<div class="history-entry"><div class="history-item"><span class="history-badge">${session.type === "scenario" ? "✳" : session.type === "vocabulary" ? "Aa" : "“"}</span><span><strong>${escapeHtml(session.title)}</strong><small>${escapeHtml(session.typeLabel)} · ${Number.isNaN(date.getTime()) ? "Saved practice" : date.toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" })} · ${confidence}</small></span><button class="history-review" data-review="${id}" aria-expanded="false">Review answer</button></div><div class="history-answer" id="answer-${id}" hidden><p>${session.answer ? escapeHtml(session.answer) : "Audio-only answer. No transcript is available."}</p>${session.hasRecording ? `<button class="history-review" data-listen="${id}">▶ Listen to recording</button>` : ""}<div class="recording-player" id="recording-${id}"></div></div></div>`;
    }).join("") : '<div class="history-empty">No practice sessions yet. Your first one can be a short answer — there’s no pressure to get it perfect.</div>';
  };

  const renderProfile = () => {
    $("#profile-name").value = state.name;
    $("#profile-email").value = state.email;
    renderProfileBadge();
  };

  document.addEventListener("click", async event => {
    const redoVocabulary = event.target.closest("[data-redo-vocabulary]");
    if (redoVocabulary) {
      state.vocabulary = initialVocabulary();
      state.vocabulary.mode = "cards";
      renderHome();
      renderVocabulary();
      goTo("vocabulary");
      showToast("Your English warm-up is reset. Start wherever you like.");
      return;
    }
    const modeButton = event.target.closest("[data-vocab-mode]");
    if (modeButton) {
      state.vocabulary.mode = modeButton.dataset.vocabMode;
      renderVocabulary();
      rotateMotivation();
      return;
    }
    const categoryButton = event.target.closest("[data-vocab-category]");
    if (categoryButton) {
      state.vocabulary.category = categoryButton.dataset.vocabCategory;
      state.vocabulary.cardIndex = currentVocabIndices()[0] ?? 0;
      state.vocabulary.revealed = false;
      renderVocabulary();
      save();
      return;
    }
    if (event.target.closest("#vocab-flashcard")) {
      state.vocabulary.revealed = !state.vocabulary.revealed;
      if (state.vocabulary.revealed && !state.vocabulary.seen.includes(state.vocabulary.cardIndex)) {
        state.vocabulary.seen.push(state.vocabulary.cardIndex);
        state.vocabulary.seen.sort((a, b) => a - b);
        rotateMotivation();
      }
      renderVocabulary();
      checkVocabularyCompletion();
      return;
    }
    if (event.target.closest("#vocab-previous") || event.target.closest("#vocab-next")) {
      const indices = currentVocabIndices();
      const position = indices.indexOf(state.vocabulary.cardIndex);
      if (event.target.closest("#vocab-previous")) {
        if (position > 0) state.vocabulary.cardIndex = indices[position - 1];
        state.vocabulary.revealed = false;
      } else {
        if (!state.vocabulary.revealed) {
          showToast("Reveal the meaning first. It’s a tiny step that helps the word stick.");
          return;
        }
        if (position === indices.length - 1) {
          state.vocabulary.category = "All words";
          state.vocabulary.cardIndex = 0;
          showToast("This set is complete. Try another category or switch practice method.");
        } else {
          state.vocabulary.cardIndex = indices[position + 1];
        }
        state.vocabulary.revealed = false;
        rotateMotivation();
      }
      renderVocabulary();
      save();
      return;
    }
    const quizOption = event.target.closest("[data-quiz-option]");
    if (quizOption) {
      const index = state.vocabulary.quizIndex;
      if (state.vocabulary.quizChecked.includes(index)) return;
      state.vocabulary.quizAnswers[index] = Number(quizOption.dataset.quizOption);
      renderVocabularyQuiz();
      save();
      return;
    }
    if (event.target.closest("#vocab-quiz-check")) {
      const index = state.vocabulary.quizIndex;
      if (state.vocabulary.quizAnswers[index] === undefined) {
        showToast("Choose the word that feels right, then check it.");
        return;
      }
      if (!state.vocabulary.quizChecked.includes(index)) state.vocabulary.quizChecked.push(index);
      renderVocabularyQuiz();
      checkVocabularyCompletion();
      rotateMotivation();
      return;
    }
    if (event.target.closest("#vocab-quiz-next")) {
      if (!state.vocabulary.quizChecked.includes(state.vocabulary.quizIndex)) return;
      const complete = state.vocabulary.quizChecked.length === vocabularyQuiz.length;
      state.vocabulary.quizIndex = complete ? 0 : (state.vocabulary.quizIndex + 1) % vocabularyQuiz.length;
      renderVocabularyQuiz();
      if (complete) showToast("Recall quiz complete. ¡Muy bien! Now make the language your own.");
      rotateMotivation();
      return;
    }
    if (event.target.closest("#vocab-answer-review")) {
      const text = state.vocabulary.answerDraft.trim();
      const words = text ? text.split(/\s+/).length : 0;
      if (words < 15) {
        showToast("Add a little more detail—perhaps a real moment, what you did, and what you learned.");
        $("#vocab-answer").focus();
        return;
      }
      state.vocabulary.answerReviewed = true;
      $("#vocab-answer-feedback").textContent = "Reflection saved. Read your answer aloud once. Does it sound like you, and does it describe something that really happened?";
      $("#vocab-answer-feedback").hidden = false;
      checkVocabularyCompletion();
      rotateMotivation();
      return;
    }
    if (event.target.closest("#vocab-speak-model") || event.target.closest("#vocab-speak-spanish")) {
      if (!("speechSynthesis" in window)) {
        $("#vocab-speak-status").textContent = "Spoken playback is not available in this browser. You can still read, repeat, and practise the phrase.";
        return;
      }
      const spanish = Boolean(event.target.closest("#vocab-speak-spanish"));
      const phrase = spokenPhrases[state.vocabulary.speakIndex];
      const utterance = new SpeechSynthesisUtterance(spanish ? phrase.spanish : phrase.english);
      utterance.lang = spanish ? "es-ES" : "en-US";
      utterance.rate = 0.88;
      speechSynthesis.cancel();
      speechSynthesis.speak(utterance);
      $("#vocab-speak-status").textContent = spanish ? "Playing the Spanish meaning. Now try the English phrase in your own voice." : "Playing a clear English model. Listen once, then repeat at your pace.";
      return;
    }
    if (event.target.closest("#vocab-speak-practised")) {
      if (!state.vocabulary.spokenPractised.includes(state.vocabulary.speakIndex)) state.vocabulary.spokenPractised.push(state.vocabulary.speakIndex);
      const nextPhrase = (state.vocabulary.speakIndex + 1) % spokenPhrases.length;
      state.vocabulary.speakIndex = nextPhrase;
      renderVocabularySpeak();
      rotateMotivation();
      checkVocabularyCompletion();
      return;
    }
    const pageButton = event.target.closest("[data-page]");
    if (pageButton) { event.preventDefault(); goTo(pageButton.dataset.page); return; }
    const topicButton = event.target.closest("[data-topic]");
    if (topicButton) {
      state.selectedTopic = topicButton.dataset.topic;
      if (topicButton.classList.contains("path-card")) goTo("learn");
      renderTopicList();
      save();
      return;
    }
    const typeButton = event.target.closest("[data-practice-type]");
    if (typeButton) {
      currentType = typeButton.dataset.practiceType;
      state.currentType = currentType;
      $$(".segment").forEach(button => button.classList.toggle("active", button === typeButton));
      renderQuestion();
      save();
      return;
    }
    if (event.target.closest("#demo-toggle")) {
      const button = $("#demo-toggle");
      const open = button.getAttribute("aria-expanded") !== "true";
      button.setAttribute("aria-expanded", String(open));
      button.classList.toggle("open", open);
      $("#demo-steps").classList.toggle("visible", open);
      state.expandedDemos = open ? [...new Set([...state.expandedDemos, activeTopic().id])] : state.expandedDemos.filter(id => id !== activeTopic().id);
      save();
    }
    if (event.target.closest("#complete-lesson")) {
      const id = activeTopic().id;
      if (!state.completedTopics.includes(id)) {
        state.completedTopics.push(id);
        showToast("Lesson complete — nicely done!");
      } else {
        showToast("This lesson is already in your completed list.");
      }
      renderTopicList();
      renderHome();
      save();
    }
    if (event.target.closest("#new-question") || event.target.closest("#skip-question")) {
      if (mediaRecorder?.state === "recording") mediaRecorder.stop();
      const listLength = questionSets[currentType].length;
      state.questionIndex[currentType] = (Number(state.questionIndex[currentType] || 0) + 1) % listLength;
      renderQuestion();
      save();
    }
    const reviewButton = event.target.closest("[data-review]");
    if (reviewButton) {
      const answer = $(`#answer-${CSS.escape(reviewButton.dataset.review)}`);
      const open = reviewButton.getAttribute("aria-expanded") !== "true";
      reviewButton.setAttribute("aria-expanded", String(open));
      answer.hidden = !open;
    }
    const confidenceButton = event.target.closest("[data-confidence]");
    if (confidenceButton) {
      const session = state.practice.find(item => item.id === confidenceButton.dataset.session);
      if (!session) return;
      session.confidence = Number(confidenceButton.dataset.confidence);
      $$(".confidence-choice", confidenceButton.closest(".confidence-rating")).forEach(button => button.setAttribute("aria-pressed", String(button === confidenceButton)));
      $("#confidence-thanks").textContent = "Saved. This is your own confidence reflection, not a score.";
      save();
      renderHome();
      renderProgress();
    }
    const listenButton = event.target.closest("[data-listen]");
    if (listenButton) {
      const id = listenButton.dataset.listen;
      const player = $(`#recording-${CSS.escape(id)}`);
      try {
        if (!audioUrls.has(id)) {
          const blob = await getRecording(id);
          if (!blob) throw new Error("The audio recording is not available on this device.");
          audioUrls.set(id, URL.createObjectURL(blob));
        }
        player.innerHTML = "";
        const audio = document.createElement("audio");
        audio.controls = true;
        audio.preload = "metadata";
        audio.src = audioUrls.get(id);
        audio.setAttribute("aria-label", "Recorded practice answer");
        player.append(audio);
      } catch (error) {
        console.error("Could not play saved recording:", error);
        showToast(error.message || "Could not play this recording.");
      }
    }
  });

  $("#answer-input").addEventListener("input", () => {
    updateWordCount();
    const { index } = currentQuestion();
    state.answers[`${currentType}:${index}`] = $("#answer-input").value;
    save();
  });

  $("#vocab-answer").addEventListener("input", () => {
    state.vocabulary.answerDraft = $("#vocab-answer").value;
    state.vocabulary.answerReviewed = false;
    $("#vocab-answer-feedback").hidden = true;
    const words = state.vocabulary.answerDraft.trim() ? state.vocabulary.answerDraft.trim().split(/\s+/).length : 0;
    $("#vocab-answer-count").textContent = `${words} words · saved automatically`;
    renderVocabularyProgress();
    save();
  });

  $("#vocab-speak-select").addEventListener("change", () => {
    state.vocabulary.speakIndex = Number($("#vocab-speak-select").value) || 0;
    renderVocabularySpeak();
    save();
  });

  $("#vocab-method-tabs").addEventListener("keydown", event => {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    const tabs = $$(".vocab-method");
    const current = tabs.indexOf(document.activeElement);
    if (current < 0) return;
    event.preventDefault();
    const next = event.key === "Home" ? 0 : event.key === "End" ? tabs.length - 1 : (current + (event.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length;
    tabs[next].focus();
    tabs[next].click();
  });

  $("#submit-answer").addEventListener("click", async () => {
    const answer = $("#answer-input").value.trim();
    if (mediaRecorder?.state === "recording") {
      mediaRecorder.stop();
      showToast("Recording stopped. Submit again when the preview is ready.");
      return;
    }
    if (!answer && !pendingRecording) {
      showToast("Write a few words or record an answer first.");
      $("#answer-input").focus();
      return;
    }
    const { question } = currentQuestion();
    const review = answer ? reviewAnswer(currentType, answer, question.title) : { checks: [] };
    const session = { id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, type: currentType, typeLabel: currentType === "scenario" ? "Cabin scenario" : currentType === "vocabulary" ? "English practice" : "Interview Q&A", title: question.title, answer, checks: review.checks, confidence: null, date: new Date().toISOString(), hasRecording: Boolean(pendingRecording) };
    const recording = pendingRecording;
    pendingRecording = null;
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    previewUrl = null;
    state.practice.push(session);
    const key = `${currentType}:${currentQuestion().index}`;
    delete state.answers[key];
    const box = $("#feedback-box");
    box.innerHTML = `<h3>${answer ? "Answer review · wording cues" : "Audio practice saved"}</h3><p>${answer ? "These are simple text matches, not a grade. They can miss good points phrased another way and cannot assess your spoken English, tone, or interview readiness." : "Your recording is saved on this device. There is no transcript or automatic assessment of spoken English, fluency, or confidence."}</p>${answer ? `<ul class="cue-list">${review.checks.map(check => `<li><span class="${check.found ? "cue-found" : "cue-missing"}">${check.found ? "Cue noticed" : "Consider this"}</span><span>${escapeHtml(check.label)}${check.found ? "" : " — if you covered this another way, keep it."}</span></li>`).join("")}</ul>` : ""}<div class="confidence-rating"><strong>How confident did you feel answering this?</strong><span>Choose your own rating; it helps you notice how confidence changes with practice.</span><div class="confidence-options" role="group" aria-label="Rate your confidence from 1 to 5">${[1, 2, 3, 4, 5].map(value => `<button class="confidence-choice" type="button" data-confidence="${value}" data-session="${escapeHtml(session.id)}" aria-pressed="false" aria-label="${value} out of 5">${value}</button>`).join("")}</div><span id="confidence-thanks" aria-live="polite">1 = not confident yet · 5 = very confident</span></div>`;
    box.hidden = false;
    $("#answer-input").value = "";
    updateWordCount();
    renderHome();
    renderProgress();
    save();
    if (recording) {
      try {
        await saveRecording(session.id, recording);
      } catch (error) {
        session.hasRecording = false;
        save();
        console.error("Could not save recorded practice:", error);
        showToast("Your written practice was saved, but the recording could not be saved.");
      }
    }
    showToast("Practice saved. Look at you, showing up!");
  });

  $("#record-button").addEventListener("click", async () => {
    if (mediaRecorder && mediaRecorder.state === "recording") {
      mediaRecorder.stop();
      return;
    }
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === "undefined") {
      $("#record-status").textContent = window.isSecureContext ? "Recording isn’t supported by this browser." : "Microphone recording requires HTTPS or localhost in this browser.";
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      recordedChunks = [];
      mediaRecorder = new MediaRecorder(stream);
      const recordedFor = `${currentType}:${currentQuestion().index}`;
      mediaRecorder.addEventListener("dataavailable", event => { if (event.data.size) recordedChunks.push(event.data); });
      mediaRecorder.addEventListener("stop", () => {
        stream.getTracks().forEach(track => track.stop());
        $("#record-button").classList.remove("recording");
        $("#record-button").querySelector("span:last-child").textContent = "Record again";
        const recording = new Blob(recordedChunks, { type: mediaRecorder.mimeType || "audio/webm" });
        const stillOnPrompt = state.currentPage === "practice" && recordedFor === `${currentType}:${currentQuestion().index}`;
        pendingRecording = stillOnPrompt && recording.size ? recording : null;
        const status = $("#record-status");
        status.textContent = !stillOnPrompt ? "Recording discarded because you left this prompt." : recording.size ? "Recording ready · submit to save it with your answer" : "No audio captured.";
        if (stillOnPrompt && recording.size) {
          const audio = document.createElement("audio");
          audio.controls = true;
          previewUrl = URL.createObjectURL(recording);
          audio.src = previewUrl;
          audio.setAttribute("aria-label", "Preview recorded answer");
          status.append(audio);
        }
      });
      mediaRecorder.start();
      $("#record-button").classList.add("recording");
      $("#record-button").querySelector("span:last-child").textContent = "Stop recording";
      $("#record-status").textContent = "Recording…";
    } catch (error) {
      console.error("Microphone recording could not start:", error);
      $("#record-status").textContent = error.name === "NotAllowedError" ? "Microphone permission was not granted." : "Could not access the microphone.";
    }
  });

  $("#profile-form").addEventListener("submit", event => {
    event.preventDefault();
    const email = $("#profile-email").value.trim();
    if (email && !$("#profile-email").checkValidity()) {
      $("#profile-email").reportValidity();
      return;
    }
    state.name = $("#profile-name").value.trim();
    state.email = email;
    renderProfileBadge();
    renderHome();
    save();
    showToast("Profile saved on this device.");
  });

  const saveProfileDraft = () => {
    state.name = $("#profile-name").value.slice(0, 40);
    state.email = $("#profile-email").value.slice(0, 200);
    renderProfileBadge();
    renderHome();
    save();
  };
  $("#profile-name").addEventListener("input", saveProfileDraft);
  $("#profile-email").addEventListener("input", saveProfileDraft);

  $("#export-backup").addEventListener("click", () => {
    const backup = { app: "cabinready", version: 1, exportedAt: new Date().toISOString(), data: state };
    const url = URL.createObjectURL(new Blob([JSON.stringify(backup, null, 2)], { type: "application/json" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = `cabinready-backup-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast("Backup downloaded. Keep it somewhere safe.");
  });

  $("#import-backup-button").addEventListener("click", () => $("#import-backup-file").click());
  $("#import-backup-file").addEventListener("change", async event => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    if (file.size > 5_000_000) {
      showToast("That backup file is too large to import.");
      return;
    }
    try {
      const backup = JSON.parse(await file.text());
      const data = backup?.data;
      const validTypes = Object.keys(questionSets);
      const validPages = ["home", "vocabulary", "learn", "practice", "progress", "profile"];
      const validTopicIds = topics.map(topic => topic.id);
      const valid = backup?.app === "cabinready" && backup.version === 1 && data && typeof data === "object"
        && Array.isArray(data.completedTopics) && Array.isArray(data.practice)
        && data.practice.every(item => item && typeof item.id === "string" && typeof item.title === "string" && typeof item.answer === "string" && validTypes.includes(item.type) && typeof item.date === "string")
        && data.answers && typeof data.answers === "object" && !Array.isArray(data.answers)
        && Object.values(data.answers).every(answer => typeof answer === "string");
      if (!valid) throw new Error("This file is not a valid CabinReady backup.");
      if (!window.confirm("Import this backup and replace the progress currently in this browser? Audio recordings are not included.")) return;
      state = {
        ...initialState(),
        name: typeof data.name === "string" ? data.name.slice(0, 40) : "",
        email: typeof data.email === "string" ? data.email.slice(0, 200) : "",
        currentPage: validPages.includes(data.currentPage) ? data.currentPage : "home",
        currentType: validTypes.includes(data.currentType) ? data.currentType : "interview",
        selectedTopic: validTopicIds.includes(data.selectedTopic) ? data.selectedTopic : "safety",
        completedTopics: [...new Set(data.completedTopics.filter(id => validTopicIds.includes(id)))],
        expandedDemos: Array.isArray(data.expandedDemos) ? [...new Set(data.expandedDemos.filter(id => validTopicIds.includes(id)))] : [],
        motivationIndex: Number.isInteger(data.motivationIndex) && data.motivationIndex >= 0 ? data.motivationIndex % motivationLines.length : 0,
        vocabulary: (() => {
          const value = data.vocabulary && typeof data.vocabulary === "object" ? data.vocabulary : initialVocabulary();
          const imported = initialVocabulary();
          const validCategories = ["All words", ...new Set(vocabularyCards.map(card => card.category))];
          imported.seen = Array.isArray(value.seen) ? [...new Set(value.seen.filter(index => Number.isInteger(index) && index >= 0 && index < vocabularyCards.length))] : [];
          imported.cardIndex = Number.isInteger(value.cardIndex) && value.cardIndex >= 0 ? value.cardIndex % vocabularyCards.length : 0;
          imported.category = validCategories.includes(value.category) ? value.category : "All words";
          imported.revealed = Boolean(value.revealed);
          imported.quizAnswers = value.quizAnswers && typeof value.quizAnswers === "object" && !Array.isArray(value.quizAnswers)
            ? Object.fromEntries(Object.entries(value.quizAnswers).filter(([index, answer]) => Number.isInteger(Number(index)) && Number(index) >= 0 && Number(index) < vocabularyQuiz.length && Number.isInteger(answer) && answer >= 0 && answer < 4))
            : {};
          imported.quizChecked = Array.isArray(value.quizChecked) ? [...new Set(value.quizChecked.filter(index => Number.isInteger(index) && index >= 0 && index < vocabularyQuiz.length && imported.quizAnswers[index] !== undefined))] : [];
          imported.quizIndex = Number.isInteger(value.quizIndex) && value.quizIndex >= 0 ? value.quizIndex % vocabularyQuiz.length : 0;
          imported.answerDraft = typeof value.answerDraft === "string" ? value.answerDraft.slice(0, 4000) : "";
          imported.answerReviewed = Boolean(value.answerReviewed) && imported.answerDraft.trim().split(/\s+/).filter(Boolean).length >= 15;
          imported.completed = imported.seen.length === vocabularyCards.length && imported.quizChecked.length === vocabularyQuiz.length && imported.answerReviewed;
          imported.mode = ["cards", "quiz", "builder", "speak"].includes(value.mode) ? value.mode : "cards";
          imported.speakIndex = Number.isInteger(value.speakIndex) && value.speakIndex >= 0 ? value.speakIndex % spokenPhrases.length : 0;
          imported.spokenPractised = Array.isArray(value.spokenPractised) ? [...new Set(value.spokenPractised.filter(index => Number.isInteger(index) && index >= 0 && index < spokenPhrases.length))] : [];
          return imported;
        })(),
        practice: data.practice.map(item => ({
          id: item.id.slice(0, 100),
          type: item.type,
          typeLabel: typeof item.typeLabel === "string" ? item.typeLabel.slice(0, 60) : "Practice",
          title: item.title.slice(0, 500),
          answer: item.answer.slice(0, 8000),
          date: item.date,
          confidence: Number.isInteger(item.confidence) && item.confidence >= 1 && item.confidence <= 5 ? item.confidence : null,
          checks: Array.isArray(item.checks) ? item.checks : [],
          hasRecording: false
        })),
        answers: Object.fromEntries(Object.entries(data.answers).filter(([key, answer]) => /^(interview|scenario|vocabulary):\d+$/.test(key) && answer.length <= 8000)),
        questionIndex: Object.fromEntries(validTypes.map(type => {
          const value = Number(data.questionIndex?.[type]);
          return [type, Number.isInteger(value) && value >= 0 ? value % questionSets[type].length : 0];
        }))
      };
      currentType = state.currentType;
      renderProfileBadge();
      renderHome();
      renderTopicList();
      renderQuestion();
      renderProgress();
      goTo(state.currentPage);
      save();
      showToast("Backup restored. Your imported progress is ready.");
    } catch (error) {
      console.error("Could not import CabinReady backup:", error);
      showToast(error.message || "Could not read that backup file.");
    }
  });

  $("#reset-progress").addEventListener("click", () => {
    if (!window.confirm("Reset all lessons, answers, and practice history saved on this device? This cannot be undone.")) return;
    state = initialState();
    clearRecordingStore().catch(error => {
      console.error("Could not clear saved recordings:", error);
      showToast("Progress was reset, but saved audio could not be cleared.");
    });
    currentType = "interview";
    renderTopicList();
    renderQuestion();
    renderHome();
    renderProgress();
    renderProfile();
    goTo("home");
    showToast("Your local progress has been reset.");
  });

  renderProfileBadge();
  renderHome();
  renderTopicList();
  renderQuestion();
  renderProgress();
  goTo(state.currentPage);
})();
