// ==========================================
// THE DREAM ARCHIVE 🌙
// THE GIRL THEY THREW AWAY
// Complete Magical Interactive Storybook
// ==========================================


// ==========================================
// 1. SELECT HTML ELEMENTS
// ==========================================

const enterArchive = document.getElementById("enterArchive");
const magicalBook = document.getElementById("magicalBook");

const starsContainer = document.getElementById("starsContainer");
const particlesContainer = document.getElementById("particlesContainer");

const worldOverlay = document.getElementById("worldOverlay");
const closeWorld = document.getElementById("closeWorld");

const overlayIcon = document.getElementById("overlayIcon");
const overlayTitle = document.getElementById("overlayTitle");
const overlayDescription = document.getElementById("overlayDescription");

const exploreWorld = document.getElementById("exploreWorld");

const soundButton = document.getElementById("soundButton");


// ==========================================
// 2. CREATE MAGICAL STARFIELD
// ==========================================

function createStars() {

    if (!starsContainer) return;

    for (let i = 0; i < 100; i++) {

        const star = document.createElement("span");

        star.innerHTML = "✦";

        star.style.position = "absolute";
        star.style.left = Math.random() * 100 + "%";
        star.style.top = Math.random() * 100 + "%";

        star.style.fontSize = Math.random() * 10 + 4 + "px";

        star.style.color = Math.random() > 0.5
            ? "#e8d1ff"
            : "#f2b8df";

        star.style.opacity = Math.random() * 0.7 + 0.2;

        star.style.animation =
            `twinkle ${Math.random() * 3 + 2}s infinite ease-in-out`;

        star.style.animationDelay = Math.random() * 3 + "s";

        starsContainer.appendChild(star);

    }

}

createStars();


// ==========================================
// 3. FLOATING MAGICAL PARTICLES
// ==========================================

function createFloatingParticles() {

    if (!particlesContainer) return;

    for (let i = 0; i < 25; i++) {

        const particle = document.createElement("span");

        particle.innerHTML = Math.random() > 0.5 ? "✧" : "·";

        particle.style.position = "absolute";
        particle.style.left = Math.random() * 100 + "%";
        particle.style.top = Math.random() * 100 + "%";

        particle.style.fontSize = Math.random() * 18 + 8 + "px";

        particle.style.color = "#d9b8ff";

        particle.style.opacity = Math.random() * 0.6 + 0.2;

        particle.style.animation =
            `floatParticle ${Math.random() * 8 + 6}s infinite ease-in-out`;

        particle.style.animationDelay = Math.random() * 5 + "s";

        particlesContainer.appendChild(particle);

    }

}

createFloatingParticles();


// ==========================================
// 4. PARTICLE ANIMATION
// ==========================================

const particleStyle = document.createElement("style");

particleStyle.textContent = `

@keyframes floatParticle {

    0% {
        transform: translateY(0) rotate(0deg);
    }

    50% {
        transform: translateY(-45px) rotate(180deg);
    }

    100% {
        transform: translateY(0) rotate(360deg);
    }

}

`;

document.head.appendChild(particleStyle);


// ==========================================
// 5. MAGICAL CLICK EFFECT
// ==========================================

function magicalBurst(x, y) {

    const symbols = ["✦", "✧", "✨", "·", "❋"];

    for (let i = 0; i < 12; i++) {

        const spark = document.createElement("span");

        spark.innerHTML =
            symbols[Math.floor(Math.random() * symbols.length)];

        spark.style.position = "fixed";

        spark.style.left = x + "px";
        spark.style.top = y + "px";

        spark.style.color = [
            "#f2b8df",
            "#d9c5ff",
            "#e8d19b"
        ][Math.floor(Math.random() * 3)];

        spark.style.fontSize = Math.random() * 16 + 10 + "px";

        spark.style.pointerEvents = "none";
        spark.style.zIndex = "9999";

        document.body.appendChild(spark);

        const angle = Math.random() * Math.PI * 2;
        const distance = Math.random() * 100 + 30;

        const destinationX = Math.cos(angle) * distance;
        const destinationY = Math.sin(angle) * distance;

        spark.animate(
            [
                {
                    transform: "translate(0, 0) scale(1)",
                    opacity: 1
                },

                {
                    transform:
                        `translate(${destinationX}px, ${destinationY}px) scale(0)`,
                    opacity: 0
                }
            ],
            {
                duration: 1000,
                easing: "ease-out"
            }
        );

        setTimeout(() => spark.remove(), 1000);

    }

}


// ==========================================
// 6. MAGICAL SOUND SYSTEM
// ==========================================

let soundEnabled = false;
let audioContext = null;

function playMagicalSound(frequency = 660) {

    if (!soundEnabled) return;

    try {

        if (!audioContext) {

            const AudioContext =
                window.AudioContext || window.webkitAudioContext;

            if (!AudioContext) return;

            audioContext = new AudioContext();

        }

        if (audioContext.state === "suspended") {
            audioContext.resume();
        }

        const oscillator = audioContext.createOscillator();
        const gain = audioContext.createGain();

        oscillator.type = "sine";

        oscillator.frequency.setValueAtTime(
            frequency,
            audioContext.currentTime
        );

        gain.gain.setValueAtTime(
            0.08,
            audioContext.currentTime
        );

        gain.gain.exponentialRampToValueAtTime(
            0.001,
            audioContext.currentTime + 0.8
        );

        oscillator.connect(gain);
        gain.connect(audioContext.destination);

        oscillator.start();
        oscillator.stop(audioContext.currentTime + 0.8);

    } catch (error) {

        console.log("Audio is unavailable:", error);

    }

}


// Sound button

if (soundButton) {

    soundButton.addEventListener("click", () => {

        soundEnabled = !soundEnabled;

        const icon = soundButton.querySelector("i");

        if (icon) {

            icon.className = soundEnabled
                ? "fa-solid fa-volume-high"
                : "fa-solid fa-volume-xmark";

        }

        if (soundEnabled) {
            playMagicalSound(880);
        }

    });

}


// ==========================================
// 7. OPEN THE MAGICAL ARCHIVE
// ==========================================

if (enterArchive) {

    enterArchive.addEventListener("click", () => {

        const rect = enterArchive.getBoundingClientRect();

        magicalBurst(
            rect.left + rect.width / 2,
            rect.top + rect.height / 2
        );

        playMagicalSound(740);

        if (magicalBook) {
            magicalBook.classList.add("book-open");
        }

        enterArchive.innerHTML = `
            <span>Welcome to the Archive</span>
            <i class="fa-solid fa-sparkles"></i>
        `;

        setTimeout(() => {

            const discoverSection = document.getElementById("discover");

            if (discoverSection) {
                discoverSection.scrollIntoView({
                    behavior: "smooth"
                });
            }

        }, 500);

    });

}


// ==========================================
// 8. OUR FOUR MAGICAL WORLDS
// ==========================================

const worlds = {

    bloom: {

        icon: "🌷",

        title: "The Bloom Garden",

        description:
            "Welcome to a garden where flowers hold forgotten dreams. Every petal tells a story, and every bloom hides a little magic.",

        color: "rgba(229, 126, 188, 0.18)",

        discovery:
            "A tiny glowing flower has appeared. Perhaps it has been waiting for you all along. ✿"

    },

    ocean: {

        icon: "🌊",

        title: "Ocean of Dreams",

        description:
            "Far beneath the shimmering surface lies a mysterious kingdom filled with glowing waters, forgotten treasures and beautiful secrets.",

        color: "rgba(87, 156, 219, 0.18)",

        discovery:
            "A mysterious light is shining beneath the water. Something wonderful is waiting to be discovered. ✨"

    },

    starlight: {

        icon: "✨",

        title: "The Starlight Room",

        description:
            "A celestial sanctuary where constellations dance, stars whisper and the universe reveals its most beautiful mysteries.",

        color: "rgba(207, 174, 255, 0.18)",

        discovery:
            "One of the stars has chosen to shine brighter. Maybe it has a message for you. 🌟"

    },

    secret: {

        icon: "🦋",

        title: "The Secret Garden",

        description:
            "Behind an ancient doorway is a hidden paradise filled with butterflies, mysterious pathways and magical surprises.",

        color: "rgba(163, 215, 165, 0.18)",

        discovery:
            "A beautiful butterfly has appeared. Follow its sparkling trail to discover something unexpected. 🦋"

    }

};


// ==========================================
// 9. OPEN A MAGICAL WORLD
// ==========================================

let currentWorld = null;

const worldButtons = document.querySelectorAll(".discover-button");

worldButtons.forEach(button => {

    button.addEventListener("click", () => {

        const worldName = button.dataset.world;

        const selectedWorld = worlds[worldName];

        if (!selectedWorld) return;

        if (!worldOverlay) return;

        currentWorld = selectedWorld;

        if (overlayIcon) {
            overlayIcon.textContent = selectedWorld.icon;
        }

        if (overlayTitle) {
            overlayTitle.textContent = selectedWorld.title;
        }

        if (overlayDescription) {
            overlayDescription.textContent = selectedWorld.description;
        }

        worldOverlay.style.background = `
            radial-gradient(
                circle at center,
                ${selectedWorld.color},
                transparent 65%
            ),
            rgba(7, 5, 17, 0.97)
        `;

        if (exploreWorld) {
            exploreWorld.innerHTML = "Begin Exploring ✧";
        }

        worldOverlay.classList.add("active");

        document.body.style.overflow = "hidden";

        const rect = button.getBoundingClientRect();

        magicalBurst(
            rect.left + rect.width / 2,
            rect.top + rect.height / 2
        );

        playMagicalSound(820);

    });

});


// Begin exploring

if (exploreWorld) {

    exploreWorld.addEventListener("click", () => {

        if (!currentWorld) return;

        magicalBurst(
            window.innerWidth / 2,
            window.innerHeight / 2
        );

        playMagicalSound(990);

        if (currentWorld === worlds.bloom) {

            if (bloomGardenExperience) {
                bloomGardenExperience.classList.add("active");
            }

            exploreWorld.style.display = "none";

            if (overlayDescription) {
                overlayDescription.textContent =
                    "Five beautiful flowers are waiting to share their secrets.";
            }

        } else {

            if (overlayDescription) {
                overlayDescription.textContent =
                    currentWorld.discovery;
            }

            exploreWorld.innerHTML =
                "✧ A Little Magic Discovered ✧";

        }

    });

}


// ==========================================
// 10. BLOOM GARDEN INTERACTIONS 🌸
// ==========================================

const bloomGardenExperience = document.getElementById("bloomGardenExperience");
const flowerMessage = document.getElementById("flowerMessage");
const memoryPetal = document.getElementById("memoryPetal");

const flowerMessages = {

    hope: {
        title: "🌸 HOPE",
        message: "Even the darkest seasons eventually give way to brighter days. Amara never stopped believing that her story could become beautiful."
    },

    courage: {
        title: "💜 COURAGE",
        message: "Courage is finding the strength to keep moving forward, even when life becomes difficult."
    },

    kindness: {
        title: "🌼 KINDNESS",
        message: "A little kindness can change someone's entire world. Amara's kindness towards Eliana opened the door to an unexpected future."
    },

    forgiveness: {
        title: "🌹 FORGIVENESS",
        message: "Forgiveness can bring peace, but it does not mean accepting mistreatment. You can forgive while protecting your heart."
    },

    beginnings: {
        title: "🌷 NEW BEGINNINGS",
        message: "Your beginning does not have to determine your ending. Like Amara, you can discover beautiful possibilities beyond your past."
    }

};


// ==========================================
// EXPLORE THE BLOOM GARDEN
// ==========================================

if (exploreWorld) {

    exploreWorld.addEventListener("click", () => {

        if (!currentWorld) return;

        magicalBurst(
            window.innerWidth / 2,
            window.innerHeight / 2
        );

        playMagicalSound(990);

        if (currentWorld === worlds.bloom) {

            bloomGardenExperience?.classList.add("active");

            exploreWorld.style.display = "none";

            if (overlayDescription) {
                overlayDescription.textContent =
                    "Five beautiful flowers are waiting to share their secrets.";
            }

        } else {

            if (overlayDescription) {
                overlayDescription.textContent = currentWorld.discovery;
            }

            exploreWorld.innerHTML =
                "✧ A Little Magic Discovered ✧";

        }

    });

}


// ==========================================
// INTERACTIVE FLOWERS
// ==========================================

if (bloomGardenExperience) {

    bloomGardenExperience.addEventListener("click", (event) => {

        if (!(event.target instanceof Element)) return;


        // ==================================
        // HANDLE FLOWER BUTTONS
        // ==================================

        const flower = event.target.closest(".garden-flower");

        if (flower) {

            const flowerName = flower.dataset.flower;

            const selectedFlower = flowerMessages[flowerName];

            if (!selectedFlower) return;


            // Update flower meaning

            if (flowerMessage) {

                flowerMessage.innerHTML = `
                    <h3>${selectedFlower.title}</h3>
                    <p>${selectedFlower.message}</p>
                `;

            }


            // Hide all previous discoveries

            const discoveryPanels = document.querySelectorAll(
                ".flower-discovery"
            );

            discoveryPanels.forEach(panel => {
                panel.classList.remove("show-discovery");
            });

            if (memoryPetal) {
                memoryPetal.classList.remove("show-memory");
            }


            // ==================================
            // REVEAL THE SELECTED DISCOVERY
            // ==================================

            let selectedDiscovery = null;


            // HOPE

            if (flowerName === "hope") {

                selectedDiscovery = memoryPetal;

                memoryPetal?.classList.add("show-memory");

            }


            // COURAGE, KINDNESS, FORGIVENESS
            // AND NEW BEGINNINGS

            else {

                const discoveryIds = {

                    courage: "courageDiscovery",

                    kindness: "kindnessDiscovery",

                    forgiveness: "forgivenessDiscovery",

                    beginnings: "beginningsDiscovery"

                };

                const discoveryId = discoveryIds[flowerName];

                if (discoveryId) {

                    selectedDiscovery = document.getElementById(
                        discoveryId
                    );

                    selectedDiscovery?.classList.add(
                        "show-discovery"
                    );

                }

            }


            // ==================================
            // MAGICAL EFFECTS
            // ==================================

            magicalBurst(
                window.innerWidth / 2,
                window.innerHeight / 2
            );

            playMagicalSound(880);


            // ==================================
            //  SCROLL TO DISCOVERY
            // ==================================

            if (selectedDiscovery) {

                setTimeout(() => {

                    selectedDiscovery.scrollIntoView({
                        behavior: "smooth",
                        block: "center"
                    });

                }, 350);

            }

            return;

        }


        // ==================================
        // 10. AMARA'S SECRET LETTER
        // ==================================

        const letterButton = event.target.closest("#readWishButton");

        if (letterButton) {

            const wishContent = document.getElementById("wishContent");

            if (!wishContent) return;

            const isOpen = wishContent.classList.toggle("show-wish");

            letterButton.textContent = isOpen
                ? "Close the little letter ✧"
                : "Read the little girl's wish ✨";


            if (isOpen) {

                setTimeout(() => {

                    wishContent.scrollIntoView({
                        behavior: "smooth",
                        block: "center"
                    });

                }, 300);

                playMagicalSound(880);

            }

        }

    });

}
// ==========================================
// 11. CLOSE A WORLD
// ==========================================

function closeWorldOverlay() {

    if (!worldOverlay) return;

    worldOverlay.classList.remove("active");

    document.body.style.overflow = "";

    currentWorld = null;

}

if (closeWorld) {

    closeWorld.addEventListener("click", closeWorldOverlay);

}

if (worldOverlay) {

    worldOverlay.addEventListener("click", event => {

        if (event.target === worldOverlay) {
            closeWorldOverlay();
        }

    });

}


// ==========================================
// 12. CURSOR STARDUST TRAIL
// ==========================================

let lastTrailTime = 0;

document.addEventListener("mousemove", event => {

    const now = Date.now();

    if (now - lastTrailTime < 70) return;

    lastTrailTime = now;

    const dust = document.createElement("span");

    dust.textContent = "✧";

    dust.style.position = "fixed";

    dust.style.left = event.clientX + "px";
    dust.style.top = event.clientY + "px";

    dust.style.color = "#d9b8ff";

    dust.style.fontSize = "12px";

    dust.style.pointerEvents = "none";

    dust.style.zIndex = "9998";

    document.body.appendChild(dust);

    dust.animate(
        [
            {
                opacity: 0.9,
                transform: "scale(1) translateY(0)"
            },

            {
                opacity: 0,
                transform: "scale(0) translateY(-25px)"
            }
        ],
        {
            duration: 700,
            easing: "ease-out"
        }
    );

    setTimeout(() => dust.remove(), 700);

});


// ==========================================
// 13. CLICK ANYWHERE FOR MAGIC
// ==========================================

document.addEventListener("click", event => {

    if (
        event.target.closest("button") ||
        event.target.closest("a")
    ) {
        return;
    }

    magicalBurst(event.clientX, event.clientY);

    playMagicalSound(600);

});


// ==========================================
// 14. THE COMPLETE STORY
// THE GIRL THEY THREW AWAY
// ==========================================

const chapters = [

    // --------------------------------------
    // PROLOGUE
    // --------------------------------------

    {
        label: "PROLOGUE",

        title: "The Child Nobody Wanted",

        illustration: "🌧️",

        caption: "Every beautiful story has a beginning. Not every beginning is beautiful.",

        story: `
THE GIRL THEY THREW AWAY

A Story of Betrayal, Love, Destiny and Redemption


On a cold evening, a little girl sat outside the gates of an orphanage, wrapped in an old, faded blanket.

She was barely four years old.

Nobody knew her real birthday. Nobody knew where she had come from. The only thing she carried was a tiny silver necklace with the letter A engraved on it.

The orphanage workers named her Amara.

She grew up watching other children leave with families while she remained behind, wondering whether somebody would ever come for her.

She never stopped dreaming of having a mother who would brush her hair, a father who would hold her hand and a home where she would never have to wonder whether she belonged.

One afternoon, a woman named Victoria Williams walked into the orphanage.

Victoria had been married to Richard Williams for eight years. Their marriage had survived endless hospital appointments, family pressure, cruel gossip and years of being questioned about why they had no children.

Some relatives called Victoria barren. Others openly suggested Richard should marry another woman.

Behind closed doors, Victoria cried over words she pretended not to hear.

After years of disappointment, she and Richard had decided to adopt.

When Victoria first saw Amara, the little girl was sitting alone, drawing a house with three people standing outside it.

"Who are these people?" Victoria asked.

"My family," Amara answered.

"Where are they?"

The little girl lowered her head.

"I don't have one yet."

Victoria's heart broke.

She knelt and gently held Amara's hands.

"Would you like to come home with me?"

Amara looked at her carefully.

"Will you send me back?"

Victoria shook her head.

"Never."

And just like that, Amara found a mother.

Or so she thought.
        `

    },


    // --------------------------------------
    // CHAPTER ONE
    // --------------------------------------

    {
        label: "CHAPTER ONE",

        title: "The Daughter of Their Hearts",

        illustration: "🏡",

        caption: "For five years, she believed she had finally found forever.",

        story: `
For five years, Amara lived happily with Victoria and Richard.

Richard adored her. He bought her storybooks, attended her school events and taught her how to ride a bicycle.

Victoria was equally affectionate.

Amara called her Mummy and believed she had finally found the family she had always dreamed of.

Then, five years after the adoption, something unexpected happened.

Victoria became pregnant.

The news spread through the family like wildfire.

After eight years of waiting, the couple was finally expecting a biological child.

Richard celebrated. Their relatives congratulated them. Victoria was overwhelmed with happiness.

Nine months later, she gave birth to a beautiful baby girl.

They named her Isabella.

At first, everything seemed perfect.

Amara loved her little sister. She sang to her, helped choose her clothes and proudly introduced her to everyone.

But slowly, something changed.

Victoria began treating Isabella differently.

Isabella received new clothes while Amara wore old ones.

Isabella had everything she requested, while Amara was constantly reminded to be grateful.

Whenever Isabella broke something, Amara was blamed.

Whenever the children argued, Victoria defended her biological daughter.

"Remember, Amara, we rescued you when nobody wanted you," Victoria would say.

Those words became familiar.

Richard noticed the difference, but his business kept him away from home. Whenever he questioned Victoria, she insisted he was imagining things.

Amara learned to remain quiet.

She did not want to lose the only family she had.
        `

    },


    // --------------------------------------
    // CHAPTER TWO
    // --------------------------------------

    {
        label: "CHAPTER TWO",

        title: "The House That Stopped Being Home",

        illustration: "🍂",

        caption: "Sometimes the hardest goodbye is leaving the place you once called home.",

        story: `
Years passed.

Amara grew into a beautiful, intelligent and hardworking young woman.

She finished school with excellent grades and earned a scholarship to study nursing.

She wanted to help people because she remembered what it felt like to be helpless.

Isabella, meanwhile, grew up surrounded by privileges.

Victoria constantly reminded everyone that Isabella was her miracle child.

One evening, Isabella accused Amara of taking an expensive necklace.

Amara denied it.

Victoria refused to listen.

"After everything we have done for you, this is how you repay us?"

"Mummy, I didn't take it."

"Don't call me that!"

The room became silent.

Richard was away on a business trip.

Victoria ordered Amara to leave the house.

Amara begged her to reconsider.

She reminded Victoria of the promises she had made when she adopted her.

But Victoria was determined.

"Go back to wherever you came from. I have my own daughter now."

Amara packed a small bag.

Before leaving, she looked at Isabella, who stood silently behind their mother.

She did not hate her sister.

She simply wondered why being loved by one child had required another child to suffer.

At the gate, Amara turned around one last time.

"Mummy, I hope one day you remember that I was once your daughter too."

Then she walked away.

Richard returned days later and discovered what had happened.

He was furious.

But Victoria insisted Amara had chosen to leave.

By the time he discovered the truth, Amara's phone number was no longer working.
        `

    },


    // --------------------------------------
    // CHAPTER THREE
    // --------------------------------------

    {
        label: "CHAPTER THREE",

        title: "A Stranger in the Rain",

        illustration: "🌧️",

        caption: "One unexpected meeting can change the direction of a life.",

        story: `
Amara struggled to survive.

She found a small room to rent and worked part-time while continuing her nursing studies.

Some nights she cried because she missed having a family.

But she refused to allow her past to destroy her future.

One rainy evening, she was walking home when she noticed a little girl sitting outside a pharmacy.

The child looked frightened.

"Are you lost, sweetheart?" Amara asked.

The girl nodded.

Her name was Eliana.

She was six years old.

Her father had stepped away to answer an urgent telephone call, and she had wandered a short distance from their car.

Amara stayed with her until her father arrived.

The man approached quickly.

"Eliana!"

The little girl ran into his arms.

"I'm sorry," he said to Amara. "Thank you for staying with her."

"She's a lovely child. Just keep a closer eye on her."

The man introduced himself as Alex.

He was dressed simply, drove an ordinary-looking car and spoke with the quiet confidence of someone accustomed to responsibility.

Amara did not know that Alex was actually Prince Alexander Sterling, heir to the throne of the Kingdom of Aurelia.

He had deliberately kept his identity private because he wanted to experience ordinary life and raise his daughter away from constant royal attention.

They exchanged polite smiles before going their separate ways.

Neither knew that their paths would soon become connected.
        `

    },


    // --------------------------------------
    // CHAPTER FOUR
    // --------------------------------------

    {
        label: "CHAPTER FOUR",

        title: "The Little Girl Who Needed a Miracle",

        illustration: "🏥",

        caption: "Kindness is most powerful when nothing is expected in return.",

        story: `
A few weeks later, Eliana became seriously ill.

Her condition worsened, and she was admitted to the royal hospital.

Doctors explained that she needed urgent blood support as part of her treatment.

Alexander was terrified.

He had lost his wife several years earlier and Eliana was the only child he had.

He stayed beside her hospital bed, refusing to leave.

The royal medical team began searching for suitable donors.

Meanwhile, Amara was completing a nursing placement at the same hospital.

When she heard about the little girl, she remembered the child she had met in the rain.

She asked whether she could be tested as a potential donor.

The medical team conducted the necessary tests and confirmed that she was a suitable match.

Amara agreed to donate.

She was not doing it for money, recognition or reward.

She simply remembered how frightening it was to be a child without anyone to protect you.

The donation was completed under medical supervision.

When Alexander learned what had happened, he was overwhelmed.

He approached Amara in the hospital corridor.

"Why would you do something so generous for a child you barely know?"

Amara looked at him.

"Because she's a child. She deserves a chance to get better."

Alexander had no answer.

He simply thanked her.

For the first time in many years, he felt that someone had reminded him what kindness looked like.
        `

    },


    // --------------------------------------
    // CHAPTER FIVE
    // --------------------------------------

    {
        label: "CHAPTER FIVE",

        title: "The Prince Without a Crown",

        illustration: "👑",

        caption: "Sometimes the greatest treasures are found in unexpected people.",

        story: `
Eliana gradually improved.

During her recovery, she repeatedly asked about the young woman who had helped her.

"Papa, where is Amara?"

Alexander smiled.

"You remember her name?"

"Of course. She's my angel."

Alexander arranged for Amara to visit.

The two quickly became friends.

Eliana loved listening to Amara's stories, especially the ones about enchanted gardens and brave little girls.

Alexander began finding excuses to spend time with Amara.

Sometimes he invited her for coffee. Other times he asked her to accompany Eliana to the hospital garden.

Their friendship grew naturally.

Amara discovered that Alex was patient, thoughtful and deeply devoted to his daughter.

Alexander discovered that Amara was intelligent, compassionate and courageous despite everything she had experienced.

He admired her strength.

She admired his kindness.

Neither rushed to define what was growing between them.

One afternoon, while watching Eliana play in the garden, Alexander asked:

"Have you ever thought about having a family of your own?"

Amara smiled sadly.

"Once. I thought I had one."

He noticed the sadness in her voice.

"What happened?"

She looked at the little girl running across the grass.

"Sometimes the people who promise never to abandon you are the first to make you feel unwanted."

Alexander gently took her hand.

"You deserve a family that chooses you every day."

For the first time in years, Amara allowed herself to imagine a different future.
        `

    },


    // --------------------------------------
    // CHAPTER SIX
    // --------------------------------------

    {
        label: "CHAPTER SIX",

        title: "A Love That Faced the World",

        illustration: "🌹",

        caption: "A beautiful future is worth standing up for.",

        story: `
Their friendship eventually became love.

Alexander took Amara to beautiful gardens, quiet lakes and places where nobody recognized him.

They shared conversations about childhood, dreams and the kind of future they wanted.

Eliana became attached to Amara.

She began calling her Auntie Amara and eventually asked whether she could call her Mummy.

Amara became emotional.

She loved Eliana, but she did not want to replace the mother the little girl had lost.

Alexander explained that Eliana simply wanted someone she felt safe with.

Their relationship was beautiful, but it was not without difficulties.

Alexander's royal adviser, Lord Sebastian, discovered the relationship.

He believed a prince should marry someone from a royal family.

"Your Highness, the kingdom will never accept a woman with no family name or royal connections."

Alexander was furious.

"She has more dignity than people who have spent their lives believing a title makes them superior."

But Sebastian was determined to stop them.

He began spreading rumours that Amara had deliberately donated blood to get close to the prince.

The rumours reached the royal family.

Some questioned her intentions.

Others accused her of pretending to be innocent.

Amara was hurt.

She had never asked Alexander for money, a title or a position.

She had simply fallen in love.

One evening, she told him:

"I don't want to become the reason you lose your kingdom."

Alexander looked at her.

"And I don't want to inherit a kingdom that teaches me to abandon the person I love."
        `

    },


    // --------------------------------------
    // CHAPTER SEVEN
    // --------------------------------------

    {
        label: "CHAPTER SEVEN",

        title: "The Reveal",

        illustration: "✨",

        caption: "The truth may arrive unexpectedly, but honesty gives it meaning.",

        story: `
One evening, Alexander invited Amara to a grand royal celebration.

She arrived wearing a simple lavender dress.

As they entered the palace, people began bowing.

Amara became confused.

Then the royal announcer spoke.

"His Royal Highness, Prince Alexander Sterling, heir to the throne of Aurelia!"

Amara froze.

She turned towards Alex.

"You're a prince?"

He nodded.

"Yes."

"Why didn't you tell me?"

"I wanted you to know me before you knew my title."

Amara felt betrayed.

She wondered whether everything between them had been real.

Alexander tried to explain, but she needed time.

For several days, she avoided him.

He respected her decision.

Eventually, he sent her a letter.

"My dearest Amara,

I have been called many things in my life. A prince, an heir, a leader and a future king.

But the happiest moments of my life were the ones when you called me Alex.

I did not hide my identity because I was ashamed of you. I hid it because I wanted one person to love me without seeing a crown.

I am sorry that my silence hurt you.

I hope one day you will understand that the man who fell in love with you was never pretending.

He was simply trying to be himself.

Alexander."

Amara read the letter several times.

She eventually agreed to meet him.

They talked honestly, and Alexander promised never to hide something so important from her again.

She forgave him, but their relationship would still have to survive the challenges ahead.
        `

    },


    // --------------------------------------
    // CHAPTER EIGHT
    // --------------------------------------

    {
        label: "CHAPTER EIGHT",

        title: "The Past Returns",

        illustration: "📜",

        caption: "Some doors close, but the past sometimes comes knocking.",

        story: `
Just when Amara thought she had finally found peace, her past returned.

Richard discovered her location through an old university contact.

He arrived at her apartment looking older and deeply troubled.

When Amara opened the door, she stood speechless.

"Amara," he whispered.

She did not know whether to welcome him or close the door.

Richard apologized.

He admitted that he had failed to protect her.

He confessed that Victoria had driven her away and that he had spent years regretting his absence.

He also revealed that Victoria had become increasingly unhappy after the adoption.

Isabella, now older, had begun questioning her mother's behaviour.

She had discovered that the necklace she once accused Amara of stealing had actually been misplaced by Victoria.

Richard asked Amara to come home.

But Amara had a question.

"Where were you when I was begging her not to send me away?"

Richard lowered his head.

"I failed you. I cannot change that."

Amara did not immediately forgive him.

She told him that forgiveness would take time.

Before leaving, Richard handed her a small box.

Inside was the silver necklace she had worn as a little girl.

He had kept it all those years.

Amara held it close.

For the first time, she wondered whether the little girl who had drawn a picture of a family might finally be able to find peace.
        `

    },


    // --------------------------------------
    // CHAPTER NINE
    // --------------------------------------

    {
        label: "CHAPTER NINE",

        title: "The Last Test",

        illustration: "⚖️",

        caption: "Truth does not need to be decorated. Eventually, it speaks for itself.",

        story: `
Lord Sebastian was not finished.

He arranged for false documents to circulate, suggesting that Amara had been paid to donate blood and had planned the entire encounter.

The accusations caused a public scandal.

Amara considered leaving the palace.

She did not want Eliana growing up surrounded by hostility.

But Alexander stood beside her.

An investigation eventually uncovered the truth.

Hospital records confirmed that Amara had volunteered before knowing anything about Alexander's royal identity.

Witnesses also confirmed that she had never requested payment.

Sebastian's deception was exposed.

He lost his position and was removed from the royal court.

The royal family finally understood that Amara had not pursued the prince.

She had simply helped a sick little girl.

And that act of kindness had changed all their lives.
        `

    },


    // --------------------------------------
    // CHAPTER TEN
    // --------------------------------------

    {
        label: "CHAPTER TEN",

        title: "The Family She Chose",

        illustration: "💍",

        caption: "Sometimes the family you choose becomes the home you always needed.",

        story: `
Alexander proposed to Amara in the garden where they had first spent time together.

Eliana held a small bouquet of white flowers.

Alexander knelt.

"Amara Grace, I cannot promise you a life without difficulties. But I can promise that you will never have to question whether you belong beside me.

Will you build a family with us?"

Amara looked at Eliana.

The little girl was smiling.

Then she looked at Alexander.

"Yes."

Their wedding became one of the most beautiful celebrations in the kingdom.

Amara did not marry a prince because she wanted a crown.

She married a man who had shown her that love could be gentle, honest and patient.

Eliana became her daughter in every way that mattered.

And together, they built a home filled with laughter, books and the kind of love Amara had once believed existed only in stories.
        `

    },


    // --------------------------------------
    // EPILOGUE
    // --------------------------------------

    {
        label: "EPILOGUE",

        title: "The Woman Who Changed the Story",

        illustration: "🌟",

        caption: "Sad beginnings do not have to write the ending.",

        story: `
Years later, Queen Amara stood inside a newly built children's home.

It was named The Silver Star Foundation.

Its mission was to provide abandoned and vulnerable children with education, shelter and loving families.

As she walked through the building, a little girl approached her.

"Your Majesty, do children without families ever get happy endings?"

Amara knelt beside her.

"Yes, sweetheart. Sometimes their stories begin with sadness, but that doesn't mean sadness gets to write the ending."

The little girl smiled.

Amara looked towards Alexander and Eliana, who were waiting near the garden.

She remembered the orphanage.

The years of rejection.

The day she was thrown out.

The hospital corridor.

The little girl who needed help.

And the prince who had entered her life without a crown.

She finally understood something.

The people who had thrown her away had never determined her worth.

They had only opened the door to a life they could never have imagined for her.

THE END.
        `

    },


    // --------------------------------------
    // LESSONS FROM THE STORY
    // --------------------------------------

    {
        label: "THE FINAL PAGE",

        title: "Lessons from the Story",

        illustration: "💜",

        caption: "Every story leaves something behind. Let this one leave you with hope.",

        story: `
THE LESSONS OF AMARA'S JOURNEY


1. EVERY CHILD DESERVES LOVE.

Being adopted does not make a child less deserving of love. Every child deserves equal dignity, protection and belonging.


2. LOVE IS SHOWN THROUGH ACTIONS.

Biological relationships do not automatically make someone a better parent. Love is demonstrated through actions, care and protection.


3. KINDNESS CAN CHANGE LIVES.

Amara helped Eliana without expecting anything in return. One act of kindness became the beginning of a new chapter.


4. NEVER JUDGE SOMEONE BY THEIR BACKGROUND.

A person's circumstances do not determine their character, potential or future.


5. TRUE LOVE REQUIRES HONESTY.

Even good intentions cannot justify hiding important truths. Trust grows through honesty and communication.


6. FORGIVENESS DOES NOT MEAN ACCEPTING MISTREATMENT.

Amara could forgive her family while maintaining healthy boundaries.


7. TITLES AND WEALTH DO NOT DETERMINE WORTH.

Alexander loved Amara for who she was, not for what she could offer his royal position.


8. YOUR BEGINNING DOES NOT HAVE TO DETERMINE YOUR ENDING.

Amara's life became more than the painful childhood she experienced.


A FINAL MESSAGE

Never allow the way someone treated you to become the measure of your worth.

You are more than your beginning.

You are more than your past.

And your story is still being written.
        `

    }

];


// ==========================================
// 15. GET STORYBOOK ELEMENTS
// ==========================================

const storyReader = document.getElementById("storyReader");

const chapterNumber = document.getElementById("chapterNumber");
const chapterTitle = document.getElementById("chapterTitle");
const chapterText = document.getElementById("chapterText");

const storyIllustration = document.getElementById("storyIllustration");
const illustrationCaption = document.getElementById("illustrationCaption");

const leftPageNumber = document.getElementById("leftPageNumber");
const rightPageNumber = document.getElementById("rightPageNumber");

const previousChapter = document.getElementById("previousChapter");
const nextChapter = document.getElementById("nextChapter");

const storyProgress = document.getElementById("storyProgress");

const closeStory = document.getElementById("closeStory");

const leftPage = document.querySelector(".left-page");
const rightPage = document.querySelector(".right-page");


// ==========================================
// 16. CURRENT CHAPTER
// ==========================================

let currentChapter = 0;


// ==========================================
// 17. DISPLAY CHAPTER
// ==========================================

function displayChapter(index) {

    if (!chapters.length) return;

    if (index < 0 || index >= chapters.length) return;

    currentChapter = index;

    const chapter = chapters[currentChapter];

    if (chapterNumber) {
        chapterNumber.textContent = chapter.label;
    }

    if (chapterTitle) {
        chapterTitle.textContent = chapter.title;
    }

    if (chapterText) {
        chapterText.textContent = chapter.story.trim();
    }

    if (storyIllustration) {
        storyIllustration.textContent = chapter.illustration;
    }

    if (illustrationCaption) {
        illustrationCaption.textContent = chapter.caption;
    }

    if (leftPageNumber) {
        leftPageNumber.textContent = currentChapter * 2 + 1;
    }

    if (rightPageNumber) {
        rightPageNumber.textContent = currentChapter * 2 + 2;
    }

    // Progress bar

    if (storyProgress) {

        const progress =
            ((currentChapter + 1) / chapters.length) * 100;

        storyProgress.style.width = `${progress}%`;

    }

    // Previous button

    if (previousChapter) {
        previousChapter.disabled = currentChapter === 0;
    }

    // Next button

    if (nextChapter) {

        if (currentChapter === chapters.length - 1) {

            nextChapter.textContent = "Close Story ✨";

        } else {

            nextChapter.textContent = "Next Chapter →";

        }

    }

    // Update optional chapter counter

    const chapterCounter = document.getElementById("chapterCounter");

    if (chapterCounter) {

        chapterCounter.textContent =
            `${currentChapter + 1} / ${chapters.length}`;

    }

}


// ==========================================
// 18. STORY COVER SCREEN
// ==========================================

const storyCoverScreen = document.getElementById("storyCoverScreen");

const beginStoryFromCover = document.getElementById("beginStoryFromCover");

const closeStoryCover = document.getElementById("closeStoryCover");


// Open the story cover first

function openStoryCover() {

    if (!storyCoverScreen) return;

    storyCoverScreen.classList.add("active");

    document.body.style.overflow = "hidden";

    playMagicalSound(740);

}


// ==========================================
// 19. OPEN THE ACTUAL STORY
// ==========================================

function openStorybook() {

    if (!storyReader) return;

    if (storyCoverScreen) {
        storyCoverScreen.classList.remove("active");
    }

    storyReader.classList.add("active");

    document.body.style.overflow = "hidden";

    displayChapter(0);

    playMagicalSound(880);

}


// ==========================================
// 20. CLOSE STORY COVER
// ==========================================

if (closeStoryCover) {

    closeStoryCover.addEventListener("click", () => {

        if (storyCoverScreen) {
            storyCoverScreen.classList.remove("active");
        }

        document.body.style.overflow = "";

    });

}


// ==========================================
// 21. BEGIN STORY BUTTON
// ==========================================

if (beginStoryFromCover) {

    beginStoryFromCover.addEventListener("click", openStorybook);

}


// ==========================================
// 22. OPEN STORY COVER BUTTONS
// ==========================================

const openStoryButtons = document.querySelectorAll(
    "#openStory, #magicalBook"
);

openStoryButtons.forEach(button => {

    button.addEventListener("click", openStoryCover);

});

// ==========================================
// 19. CLOSE STORYBOOK
// ==========================================

function closeStorybook() {

    if (!storyReader) return;

    storyReader.classList.remove("active");

    document.body.style.overflow = "";

}




// ==========================================
// 21. CLOSE STORY BUTTON
// ==========================================

if (closeStory) {

    closeStory.addEventListener("click", closeStorybook);

}


// ==========================================
// 22. PREVIOUS CHAPTER
// ==========================================

if (previousChapter) {

    previousChapter.addEventListener("click", () => {

        if (currentChapter > 0) {

            animatePageTurn();

            displayChapter(currentChapter - 1);

            playMagicalSound(540);

        }

    });

}


// ==========================================
// 23. NEXT CHAPTER
// ==========================================

if (nextChapter) {

    nextChapter.addEventListener("click", () => {

        if (currentChapter < chapters.length - 1) {

            animatePageTurn();

            displayChapter(currentChapter + 1);

            playMagicalSound(740);

        } else {

            closeStorybook();

            magicalBurst(
                window.innerWidth / 2,
                window.innerHeight / 2
            );

        }

    });

}


// ==========================================
// 24. PAGE TURN ANIMATION
// ==========================================

function animatePageTurn() {

    if (rightPage) {

        rightPage.classList.remove("page-turn");

        void rightPage.offsetWidth;

        rightPage.classList.add("page-turn");

    }

}


// ==========================================
// 25. KEYBOARD NAVIGATION
// ==========================================

document.addEventListener("keydown", event => {

    if (
        !storyReader ||
        !storyReader.classList.contains("active")
    ) {
        return;
    }

    if (event.key === "Escape") {

        closeStorybook();

    }

    if (event.key === "ArrowRight") {

        if (currentChapter < chapters.length - 1) {

            displayChapter(currentChapter + 1);

            animatePageTurn();

        }

    }

    if (event.key === "ArrowLeft") {

        if (currentChapter > 0) {

            displayChapter(currentChapter - 1);

            animatePageTurn();

        }

    }

});


// ==========================================
// 26. INITIALIZE STORYBOOK
// ==========================================

displayChapter(0);


// ==========================================
// 27. WELCOME MESSAGE
// ==========================================

console.log(
    "%c✧ Welcome to The Dream Archive ✧",
    "color: #e9b9ff; font-size: 20px; font-weight: bold;"
);

console.log(
    "%cTHE GIRL THEY THREW AWAY is ready to be discovered.",
    "color: #e8d19b; font-size: 14px;"
);

console.log(
    `📖 ${chapters.length} story sections loaded.`
);






// ==========================================
// AMARA'S SECRET LETTER ✉️
// ==========================================

const readWishButton = document.getElementById("readWishButton");
const wishContent = document.getElementById("wishContent");

if (readWishButton && wishContent) {

    readWishButton.addEventListener("click", function (event) {

        event.preventDefault();

        const isOpen = wishContent.classList.contains("show-wish");

        if (isOpen) {

            wishContent.classList.remove("show-wish");

            readWishButton.textContent =
                "Read the little girl's wish ✨";

        } else {

            wishContent.classList.add("show-wish");

            readWishButton.textContent =
                "Close the little letter ✧";

            setTimeout(() => {

                wishContent.scrollIntoView({
                    behavior: "smooth",
                    block: "center"
                });

            }, 300);

            if (typeof playMagicalSound === "function") {
                playMagicalSound(880);
            }

        }

    });

} else {

    console.error(
        "Secret Letter: Check readWishButton and wishContent IDs in HTML."
    );

}










// ==========================================
// RESET BLOOM GARDEN WHEN CHANGING WORLDS
// ==========================================

document.querySelectorAll(".discover-button").forEach(button => {

    button.addEventListener("click", () => {

        const bloomGarden = document.getElementById("bloomGardenExperience");
        const exploreButton = document.getElementById("exploreWorld");

        // Hide Bloom Garden whenever a new world is selected
        if (bloomGarden) {
            bloomGarden.classList.remove("active");
        }

        // Restore the Explore button
        if (exploreButton) {
            exploreButton.style.display = "";
            exploreButton.innerHTML = "Begin Exploring ✧";
        }

    });

});














// ==========================================
// OCEAN OF DREAMS INTERACTIONS 🌊
// ==========================================

const oceanExperiencePanel = document.getElementById(
    "oceanDreamsExperience"
);

const oceanPearlMessage = document.getElementById("oceanMessage");

const oceanPearlContent = {
    peace: {
        title: "🫧 INNER PEACE",
        message: "Amara discovered that peace does not mean having a perfect life. It means finding strength within yourself, even when life becomes uncertain."
    },

    healing: {
        title: "🐚 HEALING",
        message: "Healing takes time. Amara learned that difficult memories did not have to define her future. Every new day gave her another opportunity to grow."
    },

    dreams: {
        title: "💎 NEW DREAMS",
        message: "The dreams Amara once held as a little girl became something beautiful. She created The Silver Star Foundation, giving other children opportunities to dream too."
    }
};



// ==========================================
// UNIFIED MAGICAL WORLD EXPLORER ✨
// ==========================================

if (exploreWorld) {

    exploreWorld.addEventListener("click", () => {

        if (!currentWorld) return;

        magicalBurst(
            window.innerWidth / 2,
            window.innerHeight / 2
        );

        playMagicalSound(990);


        // ==================================
        // BLOOM GARDEN 🌸
        // ==================================

        if (currentWorld === worlds.bloom) {

            oceanExperiencePanel?.classList.remove("active");

            bloomGardenExperience?.classList.add("active");

            exploreWorld.style.display = "none";

            if (overlayDescription) {
                overlayDescription.textContent =
                    "Five beautiful flowers are waiting to share their secrets.";
            }

        }


        // ==================================
        // OCEAN OF DREAMS 🌊
        // ==================================

        else if (currentWorld === worlds.ocean) {

            bloomGardenExperience?.classList.remove("active");

            oceanExperiencePanel?.classList.add("active");

            exploreWorld.style.display = "none";

            if (overlayDescription) {
                overlayDescription.textContent =
                    "Three magical pearls are waiting to share their secrets.";
            }

        }


        // ==================================
        // OTHER MAGICAL WORLDS ✨
        // ==================================

        else {

            bloomGardenExperience?.classList.remove("active");

            oceanExperiencePanel?.classList.remove("active");

            if (overlayDescription) {
                overlayDescription.textContent =
                    currentWorld.discovery;
            }

            exploreWorld.innerHTML =
                "✧ A Little Magic Discovered ✧";

        }

    });

}




