const appNames = {
  youtube: "YouTube",
  messages: "Messages",
  tiktok: "TikTok",
  snapchat: "Snapchat",
  facetime: "FaceTime",
  google: "Google",
  notes: "Notes",
  photos: "Photos",
  settings: "Settings"
};

const state = {
  score: 0,
  muted: false,
  activeApp: null,
  activeTimer: null
};

const scoreEl = document.querySelector("#score");
const speechEl = document.querySelector("#speech");
const miniGame = document.querySelector("#miniGame");
const miniTitle = document.querySelector("#miniTitle");
const miniBody = document.querySelector("#miniBody");
const phone = document.querySelector(".phone");

function updateHud() {
  scoreEl.textContent = state.score;
}

function say(text) {
  speechEl.textContent = text;
}

function score(points, text) {
  state.score += points;
  if (text) say(text);
  tone(360 + points * 10, 0.08);
  updateHud();
}

function miss(text) {
  phone.classList.remove("shake");
  void phone.offsetWidth;
  phone.classList.add("shake");
  say(text);
  tone(120, 0.12);
  updateHud();
}

function tone(freq, seconds) {
  if (state.muted) return;
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (!AudioContext) return;
  const ctx = new AudioContext();
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.frequency.value = freq;
  osc.type = "square";
  gain.gain.setValueAtTime(0.04, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + seconds);
  osc.connect(gain).connect(ctx.destination);
  osc.start();
  osc.stop(ctx.currentTime + seconds);
}

function clearActiveTimer() {
  if (state.activeTimer) {
    clearInterval(state.activeTimer);
    state.activeTimer = null;
  }
}

function openApp(app) {
  clearActiveTimer();
  state.activeApp = app;
  miniTitle.textContent = appNames[app];
  miniBody.innerHTML = "";
  miniGame.classList.remove("hidden");
  updateHud();

  if (app === "youtube") openYouTube();
  if (app === "tiktok") openTikTok();
  if (app === "snapchat") openTapTargets("snap", "Pop the yellow snaps!", "*", 7, "Cute snap saved.");
  if (app === "messages") openMessages();
  if (app === "facetime") openFaceTime();
  if (app === "google") openGoogle();
  if (app === "notes") openNotes();
  if (app === "photos") openPhotos();
  if (app === "settings") openSettings();
}

function closeApp() {
  clearActiveTimer();
  miniGame.classList.add("hidden");
  state.activeApp = null;
  say("choose an app");
}

function openTapTargets(kind, intro, glyph, total, hitText) {
  let left = total;
  say(intro);

  const note = document.createElement("div");
  note.className = "bubble";
  note.textContent = `${left} left`;
  miniBody.append(note);

  function spawnTarget() {
    if (left <= 0) return;
    const target = document.createElement("button");
    target.className = `target ${kind}`;
    target.type = "button";
    target.textContent = glyph;
    const maxX = miniBody.clientWidth - 58;
    const maxY = miniBody.clientHeight - 74;
    target.style.left = `${Math.max(8, Math.random() * maxX)}px`;
    target.style.top = `${Math.max(58, Math.random() * maxY)}px`;
    miniBody.append(target);

    const vanish = setTimeout(() => {
      if (target.isConnected) {
        target.remove();
        miss("Too slow. The vibe got a little wobbly.");
      }
    }, 1200);

    target.addEventListener("click", () => {
      clearTimeout(vanish);
      target.remove();
      left -= 1;
      note.textContent = `${left} left`;
      score(5, hitText);
      if (left === 0) {
        clearActiveTimer();
        score(15, `${appNames[state.activeApp]} cleared. Tiny phone is proud.`);
        setTimeout(closeApp, 650);
      }
    });
  }

  spawnTarget();
  state.activeTimer = setInterval(spawnTarget, 760);
}

function openGoogle() {
  say("Search Google for the social media questions.");
  const results = {
    form: [
      ["KidWeb.org", "What is social media?", "Social media is apps and websites where people post, watch, share, and reply to stuff."],
      ["SimpleSearch.net", "Examples of social media", "Messages, videos, photos, comments, likes, livestreams, and group chats can all be parts of social media."]
    ],
    function: [
      ["ChatHelp.com", "What does social media do?", "It helps people talk fast, share ideas, plan things, learn news, and keep up with friends or groups."],
      ["SchoolBytes.org", "Why people use it", "People use it to connect, have fun, ask questions, explain things, and show what is happening."]
    ],
    causation: [
      ["WebHistory4Kids.com", "How did social media start?", "It grew as the internet got easier to use. Then phones, cameras, and apps made posting quick."],
      ["TechTiny.net", "Why did it get popular?", "It got popular because people could share from anywhere and see replies right away."]
    ],
    change: [
      ["NowAndThen.org", "How did social media change?", "It went from slower websites and blogs to fast apps with videos, stories, feeds, and live chats."],
      ["PublicPost.net", "How does it change communication?", "People can talk in shorter posts, pictures, comments, and videos instead of only long talks or letters."]
    ],
    connection: [
      ["PeopleWatch.org", "Public figures online", "Social media can help us see what public figures say, but it may not show the whole person."],
      ["NewsRoomKid.com", "Learning from posts", "Posts can help people understand public figures, but it is still smart to check more than one source."]
    ],
    perspective: [
      ["ManyViews.net", "How do public figures feel?", "Some may like talking straight to people. Some may feel stressed because comments can be fast and harsh."],
      ["ExplainIt.org", "Do they explain things differently?", "Yes. They may use short videos, pictures, captions, or comments so more people notice."]
    ],
    responsibility: [
      ["KindOnline.com", "Effects of online words", "Online words can make someone feel supported, but mean posts can hurt, embarrass, or spread drama."],
      ["ThinkFirst.org", "Being responsible online", "A good rule is pause before posting, check if it is true, and think about how it could make someone feel."]
    ]
  };

  miniBody.innerHTML = `
    <div class="google-app">
      <div class="google-logo">
        <span class="g-blue">G</span><span class="g-red">o</span><span class="g-yellow">o</span><span class="g-blue">g</span><span class="g-green">l</span><span class="g-red">e</span>
      </div>
      <div class="search-box">
        <input id="searchInput" type="text" value="what is social media?" aria-label="Search question">
        <button id="searchButton" type="button">search</button>
      </div>
      <div class="search-chips" id="searchChips"></div>
      <div class="search-results" id="searchResults"></div>
    </div>
  `;

  const input = miniBody.querySelector("#searchInput");
  const resultBox = miniBody.querySelector("#searchResults");
  const chips = miniBody.querySelector("#searchChips");
  const chipData = [
    ["form", "what is social media?"],
    ["function", "what does social media do?"],
    ["causation", "how did social media start?"],
    ["change", "how did social media change?"],
    ["connection", "public figures and social media"],
    ["perspective", "how do public figures feel?"],
    ["responsibility", "effects of online communication"]
  ];

  function renderResults(key) {
    const items = results[key] || results.form;
    resultBox.innerHTML = "";
    items.forEach(([site, title, text]) => {
      const card = document.createElement("article");
      card.className = "search-result";
      card.innerHTML = `
        <span>${site}</span>
        <h3>${title}</h3>
        <p>${text}</p>
      `;
      resultBox.append(card);
    });
    score(3, "Google showed website answers.");
  }

  chipData.forEach(([key, label]) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = label;
    button.addEventListener("click", () => {
      input.value = label;
      renderResults(key);
    });
    chips.append(button);
  });

  miniBody.querySelector("#searchButton").addEventListener("click", () => {
    const value = input.value.toLowerCase();
    const found = chipData.find(([key, label]) => value.includes(key) || label.includes(value) || value.includes(label.split(" ")[0]));
    renderResults(found ? found[0] : "form");
  });

  renderResults("form");
}

function openNotes() {
  say("Write a tiny diary note.");
  miniBody.innerHTML = `
    <div class="notes-app">
      <div class="notes-title">dear diary</div>
      <textarea id="diaryText" spellcheck="false">today my little pixel phone looked cute...</textarea>
      <button id="saveDiary" type="button">save note</button>
      <div class="note-actions">
        <button type="button" data-note-effect="private">private note</button>
        <button type="button" data-note-effect="shared">shared note</button>
      </div>
      <div class="note-effect" id="noteEffect">tap a note button to see what notes can affect</div>
      <div class="diary-status" id="diaryStatus">write anything here</div>
    </div>
  `;
  const text = miniBody.querySelector("#diaryText");
  const status = miniBody.querySelector("#diaryStatus");
  const effect = miniBody.querySelector("#noteEffect");
  const saved = localStorage.getItem("pixel-phone-diary");
  if (saved) text.value = saved;
  miniBody.querySelector("#saveDiary").addEventListener("click", () => {
    localStorage.setItem("pixel-phone-diary", text.value);
    status.textContent = "saved in your tiny diary";
    score(3, "Diary note saved.");
  });
  miniBody.querySelectorAll("[data-note-effect]").forEach((button) => {
    button.addEventListener("click", () => {
      if (button.dataset.noteEffect === "private") {
        effect.textContent = "A private note can help you sort out feelings. It can also hold personal stuff, so keeping it safe matters.";
      } else {
        effect.textContent = "A shared note can help people understand you. It can also affect privacy if it has feelings or details you did not mean to share.";
      }
      score(2, "Note effect opened.");
    });
  });
}

function openPhotos() {
  say("Tap a photo to see what can happen if it gets posted or shared.");
  miniBody.innerHTML = `
    <div class="photos-app">
      <div class="photos-top">
        <span class="cute-avatar tiny-avatar pink">O</span>
        <strong>photo roll</strong>
      </div>
      <div class="photo-grid">
        <button class="photo-card sky-photo" type="button" data-effect="Posting a calm sky photo can make people feel peaceful. But if it shows where you are right now, it can share more than you meant.">
          <div class="photo-scene">
            <div class="sun"></div>
            <div class="cloud one"></div>
            <div class="cloud two"></div>
            <div class="hill"></div>
          </div>
          <span>soft sky</span>
        </button>
        <button class="photo-card snack-photo" type="button" data-effect="A snack photo can be fun and make people smile. It can also make people compare what they have, so captions can stay kind.">
          <div class="photo-scene">
            <div class="table"></div>
            <div class="plate"></div>
            <div class="cookie"></div>
            <div class="sprinkle one"></div>
            <div class="sprinkle two"></div>
          </div>
          <span>snack time</span>
        </button>
        <button class="photo-card pet-photo" type="button" data-effect="A cute pet photo can make people happy. If another person is in the photo too, it is better to ask before posting.">
          <div class="photo-scene">
            <div class="mini-pet">
              <span class="animal-ear left"></span>
              <span class="animal-ear right"></span>
              <span class="animal-eye left"></span>
              <span class="animal-eye right"></span>
              <span class="animal-nose"></span>
            </div>
          </div>
          <span>tiny pet</span>
        </button>
        <button class="photo-card heart-photo" type="button" data-effect="A kind picture can spread support. A private picture can hurt trust if it gets shared without asking.">
          <div class="photo-scene">
            <div class="heart-pixel"></div>
            <div class="spark one"></div>
            <div class="spark two"></div>
          </div>
          <span>good vibes</span>
        </button>
      </div>
      <div class="photo-effect" id="photoEffect">tap a photo to see what it can affect</div>
    </div>
  `;
  const effect = miniBody.querySelector("#photoEffect");
  miniBody.querySelectorAll(".photo-card").forEach((button) => {
    button.addEventListener("click", () => {
      effect.textContent = button.dataset.effect;
      score(4, "Photo effect opened.");
    });
  });
}

function openSettings() {
  say("Change your phone color and wallpaper.");
  miniBody.innerHTML = `
    <div class="settings-app">
      <section>
        <h3>phone border</h3>
        <div class="setting-row">
          <button type="button" data-phone-color="#9aa0a6">gray</button>
          <button type="button" data-phone-color="#2b2230">black</button>
          <button type="button" data-phone-color="#5c8dff">blue</button>
        </div>
      </section>
      <section>
        <h3>wallpaper</h3>
        <div class="setting-row">
          <button type="button" data-wallpaper="gray">gray</button>
          <button type="button" data-wallpaper="blue">blue</button>
          <button type="button" data-wallpaper="purple">purple</button>
          <button type="button" data-wallpaper="original">original</button>
        </div>
      </section>
      <div class="settings-preview">tap a color</div>
      <div class="settings-effect" id="settingsEffect">settings can change how the phone feels, but they do not change who you are.</div>
    </div>
  `;
  const effect = miniBody.querySelector("#settingsEffect");

  miniBody.querySelectorAll("[data-phone-color]").forEach((button) => {
    button.addEventListener("click", () => {
      phone.style.background = button.dataset.phoneColor;
      effect.textContent = "Phone color can make your phone feel more like you. It mostly affects mood and style, not other people.";
      score(2, `Phone border changed to ${button.textContent}.`);
    });
  });

  miniBody.querySelectorAll("[data-wallpaper]").forEach((button) => {
    button.addEventListener("click", () => {
      document.body.classList.remove("wall-gray", "wall-blue", "wall-purple", "wall-original");
      document.body.classList.add(`wall-${button.dataset.wallpaper}`);
      effect.textContent = "Wallpaper can make the screen feel calm, fun, or distracting. Picking one is a small way to control your space.";
      score(2, `Wallpaper changed to ${button.textContent}.`);
    });
  });
}

function openYouTube() {
  say("Scroll the YouTube feed, react to the post, then inspect the comments.");
  const comments = [
    {
      kind: "positive",
      text: "PixelFan: I like that they explained their plan calmly.",
      effect: "Positive career effect: respectful support can make a politician seem trustworthy and encourage more people to listen."
    },
    {
      kind: "positive",
      text: "TownKid: This made me want to learn more before voting.",
      effect: "Positive career effect: thoughtful comments can help their campaign look serious and informed."
    },
    {
      kind: "negative",
      text: "MeanBean: This person is the worst. No one should listen.",
      effect: "Negative career effect: harsh comments can damage their reputation and make the conversation feel unsafe."
    },
    {
      kind: "negative",
      text: "ScrollGob: They look silly and their ideas are dumb.",
      effect: "Negative career effect: insults can distract from real issues and make people judge them personally."
    }
  ];

  miniBody.innerHTML = `
    <div class="youtube-app">
      <div class="youtube-feed">
        <article class="video-card small-video">
          <div class="video-thumb mini-thumb"></div>
          <strong>tiny cooking hack</strong>
        </article>
        <article class="video-card politician-video">
          <div class="video-thumb politician-thumb">
            <div class="podium">VOTE</div>
            <div class="candidate-face">
              <span class="candidate-eye left"></span>
              <span class="candidate-eye right"></span>
              <span class="candidate-mouth"></span>
            </div>
          </div>
          <h3>Mayor Pixel: Vote for kindness parks!</h3>
          <p>I want more playgrounds, cleaner streets, and kinder town meetings.</p>
          <div class="reaction-row">
            <button id="likeButton" type="button">like</button>
            <button id="dislikeButton" type="button">dislike</button>
            <button id="ytCommentsButton" type="button">comments</button>
          </div>
          <div class="yt-result" id="ytResult">Choose like or dislike.</div>
          <div class="yt-comments hidden" id="ytComments"></div>
          <div class="career-effect hidden" id="careerEffect">Tap a comment to see the effect.</div>
        </article>
      </div>
    </div>
  `;

  const result = miniBody.querySelector("#ytResult");
  const commentsBox = miniBody.querySelector("#ytComments");
  const careerEffect = miniBody.querySelector("#careerEffect");

  miniBody.querySelector("#likeButton").addEventListener("click", () => {
    result.textContent = "You liked the post. Support can boost a public image.";
    score(7, "You liked the YouTube post.");
  });

  miniBody.querySelector("#dislikeButton").addEventListener("click", () => {
    result.textContent = "You disliked the post. Criticism can lower trust if it turns mean.";
    miss("You disliked the YouTube post.");
  });

  miniBody.querySelector("#ytCommentsButton").addEventListener("click", () => {
    commentsBox.classList.remove("hidden");
    commentsBox.innerHTML = "";
    careerEffect.classList.remove("hidden");
    careerEffect.textContent = "Tap a comment to see the effect.";

    comments.forEach((comment) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = `yt-comment ${comment.kind}`;
      button.textContent = comment.text;
      button.addEventListener("click", () => {
        careerEffect.textContent = comment.effect;
        if (comment.kind === "positive") {
          score(5, "A respectful YouTube comment helped the conversation.");
        } else {
          miss("A harsh YouTube comment hurt the conversation.");
        }
      });
      commentsBox.append(button);
    });
  });
}

function openMessages() {
  say("Choose a cute contact, then send a kind or not-so-kind text.");
  const contacts = [
    {
      name: "Jessica",
      color: "peach",
      face: "^_^",
      prompt: "Jessica made a tiny drawing for you.",
      positive: "this drawing is amazing!",
      negative: "that looks weird",
      happy: "Jessica: yay!! i worked so hard on it!",
      mad: "Jessica: oh... that hurt my art feelings.",
      positiveEffect: "Positive effect: Jessica feels proud and wants to keep creating art.",
      negativeEffect: "Negative effect: Jessica might feel embarrassed and stop sharing drawings."
    },
    {
      name: "Sophie",
      color: "mint",
      face: "o_o",
      prompt: "Sophie is nervous about her blonde braids.",
      positive: "you look super cool!",
      negative: "that outfit is bad",
      happy: "Sophie: really?? now i feel brave!",
      mad: "Sophie: wow. nevermind then.",
      positiveEffect: "Positive effect: Sophie gains confidence and feels safe being herself.",
      negativeEffect: "Negative effect: Sophie may feel judged and less confident next time."
    },
    {
      name: "Kate",
      color: "yellow",
      face: ":D",
      prompt: "Kate asks if you want to hang out after school.",
      positive: "yes! that sounds fun",
      negative: "no you are boring",
      happy: "Kate: best day ever!",
      mad: "Kate: that was mean. i just asked.",
      positiveEffect: "Positive effect: Kate feels included and excited to spend time together.",
      negativeEffect: "Negative effect: Kate feels rejected in a harsh way."
    },
    {
      name: "Aysia",
      color: "sky",
      face: "-_-",
      prompt: "Aysia says she had a rough day.",
      positive: "i am here for you",
      negative: "get over it",
      happy: "Aysia: thank you. i needed that.",
      mad: "Aysia: okay... i will stop talking.",
      positiveEffect: "Positive effect: Aysia feels supported and less alone.",
      negativeEffect: "Negative effect: Aysia may hide her feelings instead of asking for help."
    },
    {
      name: "Nancy",
      color: "pink",
      face: "*_*",
      prompt: "Nancy got a good grade and is celebrating.",
      positive: "you earned it!",
      negative: "it was probably easy",
      happy: "Nancy: thank youuu i studied a lot!",
      mad: "Nancy: why would you say that?",
      positiveEffect: "Positive effect: Nancy feels seen for her effort.",
      negativeEffect: "Negative effect: Nancy feels like her hard work does not matter."
    },
    {
      name: "Sofia",
      color: "purple",
      face: "._.",
      prompt: "Sofia sends a new song she made.",
      positive: "this sounds beautiful",
      negative: "turn it off",
      happy: "Sofia: i am smiling so much rn.",
      mad: "Sofia: ouch. i was excited to show you.",
      positiveEffect: "Positive effect: Sofia feels encouraged to share more music.",
      negativeEffect: "Negative effect: Sofia may feel scared to share creative work again."
    }
  ];

  let activeContact = contacts[0];
  let lastEffect = "Pick positive or negative and this yellow box will explain what that message can do.";

  miniBody.innerHTML = `
    <div class="messages-app">
      <div class="contact-list" id="contactList"></div>
      <div class="text-panel">
        <div class="thread-head" id="threadHead"></div>
        <div class="chat-stack" id="chatStack"></div>
        <div class="message-actions" id="messageActions"></div>
        <button class="effect-box" id="effectBox" type="button">${lastEffect}</button>
      </div>
    </div>
  `;

  const contactList = miniBody.querySelector("#contactList");
  const threadHead = miniBody.querySelector("#threadHead");
  const chatStack = miniBody.querySelector("#chatStack");
  const messageActions = miniBody.querySelector("#messageActions");
  const effectBox = miniBody.querySelector("#effectBox");

  function avatarMarkup(contact, size = "") {
    return `
      <span class="avatar cute-avatar ${size} ${contact.color}" aria-hidden="true">${contact.face}</span>
    `;
  }

  function renderContacts() {
    contactList.innerHTML = "";
    contacts.forEach((contact) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = `contact-card ${contact.color}`;
      button.classList.toggle("selected", contact === activeContact);
      button.innerHTML = `
        ${avatarMarkup(contact)}
        <span class="contact-name">${contact.name}</span>
      `;
      button.addEventListener("click", () => {
        activeContact = contact;
        lastEffect = "Pick positive or negative and this yellow box will explain what that message can do.";
        renderMessages();
        renderContacts();
      });
      contactList.append(button);
    });
  }

  function renderMessages() {
    threadHead.innerHTML = `
      ${avatarMarkup(activeContact, "tiny-avatar")}
      <strong>${activeContact.name}</strong>
    `;
    chatStack.innerHTML = `<div class="bubble">${activeContact.name}: ${activeContact.prompt}</div>`;
    messageActions.innerHTML = "";
    effectBox.textContent = lastEffect;

    [
      ["positive", activeContact.positive, activeContact.happy, activeContact.positiveEffect],
      ["negative", activeContact.negative, activeContact.mad, activeContact.negativeEffect]
    ].forEach(([kind, label, reply, effect]) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = `send-choice ${kind}`;
      button.textContent = label;
      button.addEventListener("click", () => {
        chatStack.innerHTML += `
          <div class="bubble me">${label}</div>
          <div class="bubble ${kind === "positive" ? "happy" : "mad"}">${reply}</div>
        `;
        lastEffect = effect;
        effectBox.textContent = "Tap to see the effect";
        if (kind === "positive") {
          score(10, `${activeContact.name} feels happy because your words were kind.`);
        } else {
          miss(`${activeContact.name} got upset because the message was unkind.`);
        }
      });
      messageActions.append(button);
    });
  }

  effectBox.addEventListener("click", () => {
    effectBox.textContent = lastEffect;
    tone(440, 0.08);
  });

  renderContacts();
  renderMessages();
}

function openTikTok() {
  say("Post a cute animal picture, then check the comments.");
  const comments = [
    {
      kind: "positive",
      text: "comment: this is so cute!! it made my day",
      face: ":D",
      effect: "Positive effect: kind comments can make someone feel proud, happy, and excited to share more."
    },
    {
      kind: "positive",
      text: "comment: the little paws are adorable",
      face: "^_^",
      effect: "Positive effect: sweet words can make the creator feel noticed in a good way."
    },
    {
      kind: "negative",
      text: "comment: this post is boring",
      face: ":(",
      effect: "Negative effect: mean comments can make someone feel embarrassed or not want to post again."
    },
    {
      kind: "negative",
      text: "comment: nobody cares about this",
      face: ":'(",
      effect: "Negative effect: harsh words can stick in someone's head and hurt their confidence."
    }
  ];
  let current = null;
  let nextKind = "negative";

  miniBody.innerHTML = `
    <div class="tiktok-app">
      <div class="tiktok-post">
        <div class="post-top">
          <span class="cute-avatar tiny-avatar mint">o_o</span>
          <strong>@tiny_pet_day</strong>
        </div>
        <div class="animal-photo" aria-label="Cute animal picture">
          <div class="animal">
            <span class="animal-ear left"></span>
            <span class="animal-ear right"></span>
            <span class="animal-eye left"></span>
            <span class="animal-eye right"></span>
            <span class="animal-nose"></span>
          </div>
        </div>
        <p class="caption">posted a tiny pet pic</p>
        <button class="comment-button" id="commentButton" type="button">comments</button>
        <div class="comment-card hidden" id="commentCard"></div>
      </div>
      <button class="corner-reaction hidden" id="cornerReaction" type="button" aria-label="Show comment effect"></button>
    </div>
  `;

  const commentButton = miniBody.querySelector("#commentButton");
  const commentCard = miniBody.querySelector("#commentCard");
  const cornerReaction = miniBody.querySelector("#cornerReaction");

  commentButton.addEventListener("click", () => {
    const matchingComments = comments.filter((comment) => comment.kind === nextKind);
    current = matchingComments[Math.floor(Math.random() * matchingComments.length)];
    nextKind = nextKind === "negative" ? "positive" : "negative";
    commentCard.textContent = current.text;
    commentCard.className = `comment-card ${current.kind}`;
    cornerReaction.textContent = current.face;
    cornerReaction.className = `corner-reaction ${current.kind}`;
    cornerReaction.setAttribute("aria-label", `Show ${current.kind} comment effect`);

    if (current.kind === "positive") {
      score(8, "A kind TikTok comment popped up.");
    } else {
      miss("A mean TikTok comment popped up.");
    }
  });

  cornerReaction.addEventListener("click", () => {
    if (!current) return;
    commentCard.textContent = current.effect;
    tone(current.kind === "positive" ? 520 : 150, 0.1);
  });
}

function openFaceTime() {
  say("Say hi on FaceTime. Relaxing goes up, but too much online-only talking can raise anxiety too.");
  let anxiety = 12;
  let relaxing = 20;
  let saidCount = 0;
  const lines = [
    "hi!",
    "how are you?",
    "i like your shirt",
    "want to talk?",
    "that is funny"
  ];

  miniBody.innerHTML = `
    <div class="facetime-app">
      <button class="mood-corner anxiety-face" id="anxietyInfo" type="button" aria-label="Explain social anxiety">:?</button>
      <button class="mood-corner calm-face" id="calmInfo" type="button" aria-label="Explain relaxing">:)</button>
      <div class="call-window">
        <div class="call-person">
          <span class="call-eye left"></span>
          <span class="call-eye right"></span>
          <span class="call-smile"></span>
        </div>
        <strong>FaceTime friend</strong>
      </div>
      <div class="meter-pair">
        <label>social anxiety <span id="anxietyNumber">12</span>%</label>
        <div class="meter anxiety-meter"><span id="anxietyMeter"></span></div>
        <label>relaxing <span id="relaxNumber">20</span>%</label>
        <div class="meter relax-meter"><span id="relaxMeter"></span></div>
      </div>
      <div class="facetime-chat" id="facetimeChat">
        <div class="bubble">friend: hi, it is nice to see you!</div>
      </div>
      <div class="facetime-actions" id="facetimeActions"></div>
      <div class="facetime-effect" id="facetimeEffect">Tap the corner faces to learn what each feeling means.</div>
    </div>
  `;

  const anxietyMeter = miniBody.querySelector("#anxietyMeter");
  const relaxMeter = miniBody.querySelector("#relaxMeter");
  const anxietyNumber = miniBody.querySelector("#anxietyNumber");
  const relaxNumber = miniBody.querySelector("#relaxNumber");
  const chat = miniBody.querySelector("#facetimeChat");
  const actions = miniBody.querySelector("#facetimeActions");
  const effect = miniBody.querySelector("#facetimeEffect");

  function renderMeters() {
    anxietyMeter.style.width = `${anxiety}%`;
    relaxMeter.style.width = `${relaxing}%`;
    anxietyNumber.textContent = anxiety;
    relaxNumber.textContent = relaxing;
  }

  lines.forEach((line) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = line;
    button.addEventListener("click", () => {
      saidCount += 1;
      relaxing = Math.min(100, relaxing + 9);
      anxiety = Math.min(100, anxiety + 4 + (saidCount % 5 === 0 ? 18 : 0));
      chat.innerHTML += `<div class="bubble me">${line}</div>`;
      chat.innerHTML += `<div class="bubble happy">friend: yay, thanks for talking with me.</div>`;
      chat.scrollTop = chat.scrollHeight;
      renderMeters();

      if (saidCount % 5 === 0) {
        miss("After 5 online things, social anxiety jumped higher.");
        effect.textContent = "Doing lots of online talking can feel easier, but face-to-face talking may still feel awkward.";
      } else {
        score(5, "You said something on FaceTime.");
        effect.textContent = "Relaxing went up because FaceTime feels comfortable and familiar.";
      }
    });
    actions.append(button);
  });

  miniBody.querySelector("#anxietyInfo").addEventListener("click", () => {
    effect.textContent = "Social anxiety can go up because only communicating online can make face-to-face talking feel more awkward.";
    tone(150, 0.1);
  });

  miniBody.querySelector("#calmInfo").addEventListener("click", () => {
    effect.textContent = "Relaxing can go up because you feel comfortable here, behind a screen, with time to think.";
    tone(520, 0.1);
  });

  renderMeters();
}

document.querySelectorAll(".app").forEach((button) => {
  button.addEventListener("click", () => openApp(button.dataset.app));
});

document.querySelector("#closeMini").addEventListener("click", closeApp);
document.querySelector("#homeBtn").addEventListener("click", closeApp);
document.querySelector("#sparkleBtn").addEventListener("click", () => {
  score(3, "Sparkle mode. The little phone is extra cute.");
});
document.querySelector("#muteBtn").addEventListener("click", () => {
  state.muted = !state.muted;
  document.querySelector("#muteBtn").textContent = state.muted ? "x" : "S";
});

setInterval(() => {
  const now = new Date();
  document.querySelector("#clock").textContent = now.toLocaleTimeString([], {
    hour: "numeric",
    minute: "2-digit"
  });
}, 1000);

updateHud();
