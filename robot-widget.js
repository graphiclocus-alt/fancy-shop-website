
document.addEventListener("DOMContentLoaded", () => {

    const stage = document.getElementById("robotStage");
    const bubble = document.getElementById("speechBubble");
    const dialogue = document.getElementById("robotDialogue");

    const leftRobot = document.getElementById("robotLeft");
    const rightRobot = document.getElementById("robotRight");

    if (!stage || !bubble || !dialogue ||
        !leftRobot || !rightRobot) {

        console.error("Robot HTML elements missing!");
        return;
    }

    const wait = ms =>
        new Promise(resolve => setTimeout(resolve, ms));

    async function speak(message, duration) {

        dialogue.textContent = message;
        bubble.classList.add("show");

        await wait(duration);
    }

    async function hideBubble() {

        bubble.classList.remove("show");

        await wait(600);
    }

    async function animateRobots() {

        while (true) {

            // RESET TO START
            stage.classList.remove(
                "meet",
                "walking",
                "talking",
                "exit-cross"
            );

            bubble.classList.remove("show");

            await wait(100);

            // ENTRY
            stage.classList.add("walking");

            // Force browser to apply initial positions
            void leftRobot.offsetWidth;
            void rightRobot.offsetWidth;

            stage.classList.add("meet");

            // Wait until both reach the center
            await wait(5500);

            // STOP WALKING
            stage.classList.remove("walking");

            // TALKING
            stage.classList.add("talking");

            await speak(
                "வணக்கம்! எப்படி இருக்கீங்க? ❤️",
                3000
            );

            await speak(
                "நல்லா இருக்கேன்! நீங்க எங்க போறீங்க?",
                3000
            );

            await speak(
                "நான் shopping போகலாம்னு இருக்கேன்!",
                3000
            );

            await speak(
                "அப்படியா! நம்ம Bhavithra Plastic & Fancy Items கடைக்கு வாங்க!",
                3500
            );

            await speak(
                "அங்க என்னென்ன items கிடைக்கும்?",
                3000
            );

            await speak(
                "Fancy items, bottles, mugs, household items எல்லாமே கிடைக்கும்!",
                4000
            );

            await speak(
                "Wow! அப்போ நானும் வரேன்! 🛍️",
                3000
            );

            await speak(
                "வாங்க... பிடிச்சதை வாங்கிக்கோங்க! ❤️",
                3500
            );

            // HIDE DIALOGUE
            await hideBubble();

            stage.classList.remove("talking");

            // EXIT: Remove meet BEFORE applying exit class
            stage.classList.remove("meet");

            // Start walking in opposite directions
            stage.classList.add("walking");

            await wait(100);

            stage.classList.add("exit-cross");

            // Wait until both robots leave the screen
            await wait(6500);

            // STOP WALKING
            stage.classList.remove("walking");

            // RESET EXIT POSITIONS
            stage.classList.remove("exit-cross");

            // Wait before next entry
            await wait(5000);
        }
    }

    // Start animation
    animateRobots();

});

