// Story scenes
const story = {

    // Beginning
    start: {
        title: "Dilemmas in NYC",

        text: "On December 15, you wake up to the sound of your alarm. It's 11:30 AM... you have exactly 20 minutes to get ready and leave for school. You just remembered... YOU HAVE A PRESENTATION AT 1PM SHARP!!! You have 1 hour and 5 minutes to get there ON TIME!!! There are a few options:",

        choices: [
            {
                text: "Option A: Walk 10 minutes to the 4 train.",
                next: "fourtrain"
            },
            {
                text: "Option B: Walk 5 minutes to the D train.",
                next: "dtrain"
            },
            {
                text: "Option C: Walk 5 minutes to the BxM4 express bus.",
                next: "expressbus"
            },
            {
                text: "Option D: Walk 2 minutes to the Bx1 and take the 6 train.",
                next: "bx1"
            }
        ]
    },


    // OPTION A: 4 TRAIN
    fourtrain: {
        title: "4 Train Route",

        text: "You walk 10 minutes to the 4 train. After getting on, you arrive at 125th Street. However, the train has been stopped at the station for 3 minutes. You see that the next 6 train is coming in 2 minutes. Will you stay on the 4 and hope for the best or get on the upcoming 6 train?",

        choices: [
            {
                text: "Stay on the 4 train until you reach 59th Street. Risk another delay, but avoid switching trains.",
                next: "fourStay"
            },
            {
                text: "Get off the 4 train and wait for the upcoming 6 train. Risk missing time, but potentially save your commute.",
                next: "fourSwitch"
            }
        ]
    },


    // Staying on the 4 train
    fourStay: {
        title: "Taking Your Chances",

        text: "You decide to stay on the 4 train. After a few stressful minutes, the train finally starts moving again. You keep checking your phone, hoping you will make it to Hunter College on time.",

        choices: [
            {
                text: "Stay on the train until 59th Street.",
                next: "onTime"
            },
            {
                text: "Get off and try another route.",
                next: "late"
            }
        ]
    },


    // Switching to the 6 train
    fourSwitch: {
        title: "A Risky Switch",

        text: "You rush to the 6 train platform. Unfortunately, the train doors are closing. You manage to get on just in time, but the train is packed. You wonder if switching was the right decision.",

        choices: [
            {
                text: "Stay on the 6 train and hope for the best.",
                next: "onTime"
            },
            {
                text: "Get off and look for another option.",
                next: "late"
            }
        ]
    },


    // OPTION B: D TRAIN
    dtrain: {
        title: "D Train Route",

        text: "You run to the upcoming D train, almost getting caught by the closing doors. You're on the D train... or so you thought. You notice the train making local stops. YOU GOT ON THE WRONG TRAIN! You're on the B train. The next stop is a shared stop for the D and B trains. The actual D train comes in 5 minutes and goes express from 125th Street directly to 59th Street-Columbus Circle. Will you stay on the B train or wait for the D train?",

        choices: [
            {
                text: "Stay on the B train. It's already moving, but it makes local stops.",
                next: "btrain"
            },
            {
                text: "Wait 5 minutes for the D train. It goes express, but you might lose valuable time.",
                next: "nextstop"
            }
        ]
    },


    // Staying on the B train
    btrain: {
        title: "The Wrong Train",

        text: "You decide to stay on the B train. It makes several local stops, and every stop feels like an eternity. You are starting to regret your decision.",

        choices: [
            {
                text: "Stay on the B train and hope for the best.",
                next: "late"
            },
            {
                text: "Get off and switch to another train.",
                next: "onTime"
            }
        ]
    },


    // Waiting for the D train
    nextstop: {
        title: "Waiting for the D",

        text: "You get off at the next station and wait for the D train. Five minutes pass. You see the train approaching, but your presentation is getting closer and closer.",

        choices: [
            {
                text: "Wait for the D train and take the express route.",
                next: "onTime"
            },
            {
                text: "Give up waiting and take the B train.",
                next: "late"
            }
        ]
    },


    // OPTION C: BxM4 EXPRESS BUS
    expressbus: {
        title: "BxM4 Express Bus Route",

        text: "You walk 5 minutes to the BxM4 express bus stop. You finally get on the bus, but traffic is unusually heavy. Your driver announces that there is an accident ahead. You have two options. Do you stay on the bus and hope traffic clears, or get off and try taking the subway?",

        choices: [
            {
                text: "Stay on the express bus. Risk getting stuck in traffic, but avoid navigating another route.",
                next: "busStay"
            },
            {
                text: "Get off and find the nearest subway station. Risk losing time walking, but potentially avoid traffic.",
                next: "busSwitch"
            }
        ]
    },


    // Staying on the express bus
    busStay: {
        title: "Stuck in Traffic",

        text: "You decide to stay on the BxM4. Traffic barely moves, and you keep checking the time. You begin wondering if you should have taken the subway instead.",

        choices: [
            {
                text: "Stay on the bus and hope traffic clears.",
                next: "late"
            },
            {
                text: "Ask the driver to let you off at the next stop.",
                next: "onTime"
            }
        ]
    },


    // Switching from the express bus
    busSwitch: {
        title: "A Change of Plans",

        text: "You get off the bus and rush toward the nearest subway station. You have no idea whether this decision will save you time or make things worse.",

        choices: [
            {
                text: "Take the first available subway.",
                next: "onTime"
            },
            {
                text: "Wait for an express train.",
                next: "late"
            }
        ]
    },


    // OPTION D: Bx1 AND 6 TRAIN
    bx1: {
        title: "Bx1 and 6 Train Route",

        text: "You walk 2 minutes to the Bx1 bus. The bus takes you to the crosswalk at 138th Street and 3rd Avenue. You cross the street and prepare to hop on the 6 train. However, traffic is moving slowly. Will you stay on the bus until your stop or get off early and walk to the subway?",

        choices: [
            {
                text: "Stay on the Bx1 until 138th Street. Risk getting caught in traffic, but avoid missing your connection.",
                next: "bx1Stay"
            },
            {
                text: "Get off early and walk to the 6 train. Risk a longer walk, but potentially arrive faster.",
                next: "bx1Switch"
            }
        ]
    },


    // Staying on the Bx1
    bx1Stay: {
        title: "The Bus Is Moving Slowly",

        text: "You stay on the Bx1, but traffic is moving slowly. You keep checking the time and realize you might miss your connection.",

        choices: [
            {
                text: "Stay on the bus until 138th Street.",
                next: "late"
            },
            {
                text: "Get off early and walk to the station.",
                next: "onTime"
            }
        ]
    },


    // Getting off the Bx1 early
    bx1Switch: {
        title: "A Shortcut or a Mistake?",

        text: "You get off the bus early and rush toward the subway station. You make it to the platform, but the next 6 train is delayed. You are running out of time!",

        choices: [
            {
                text: "Wait for the 6 train.",
                next: "late"
            },
            {
                text: "Find another way to Hunter College.",
                next: "onTime"
            }
        ]
    },


    // ENDING 1
    onTime: {
        title: "Ending 1: You Made It!",

        text: "After a stressful journey through NYC, you finally arrive at Hunter College! You rush into the building and make it just in time for your 1 PM presentation. You survived the morning chaos. Your presentation can finally begin!",

        choices: []
    },


    // ENDING 2
    late: {
        title: "Ending 2: Too Late!",

        text: "Unfortunately, your transportation decisions cost you valuable time. You finally arrive at Hunter College, but your presentation has already started. You rush into the classroom, only to realize that you missed your opportunity. Next time, remember to set your alarm!",

        choices: []
    }

};


// Start the story
function startStory() {

    document.getElementById("welcome").style.display = "none";

    document.getElementById("story").style.display = "block";

    showScene("start");

}


// Display different scenes
function showScene(sceneName) {

    const scene = story[sceneName];

    document.getElementById("scene-title").textContent = scene.title;

    document.getElementById("scene-text").textContent = scene.text;

    const choicesContainer = document.getElementById("choices");

    // Clear previous choices
    choicesContainer.innerHTML = "";

    // Create buttons for each choice
    scene.choices.forEach(function(choice) {

        const button = document.createElement("button");

        button.textContent = choice.text;

        button.classList.add("choice-btn");

        // Move to the next scene when clicked
        button.addEventListener("click", function() {

            showScene(choice.next);

        });

        choicesContainer.appendChild(button);

    });

}


// Restart the story
function restartStory() {

    document.getElementById("story").style.display = "none";

    document.getElementById("welcome").style.display = "block";

}
