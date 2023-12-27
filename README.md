# ONLINE POMODORO TIMER
#### Video Demo:  <https://youtu.be/iRgPMRGiTCM>
#### Description:
This is my final project. It's a simple web app using Flask and Python, with HTML, CSS, JS, and SQLite. Its purpose in life is to help people (including me) be more productive. It consists of two parts. The first one is the timer itself, which can be played in three options: 40, 50, and 60 minutes. This should be enough to make the most of your study session without feeling overwhelmed and also without taking ineffective short sessions. Moreover, there is no convenient pause option; once you initiate a task, it's crucial to see it through to completion. The second part is something called colored noise, which is a new technique used to reduce anxiety and stay focused, especially for people who have ADHD (count me). You have multiple choices of noise, and there is a quick guide on how to use it and why it is useful provided in the instructions part of the web app. You also get a small quote every time you refresh the page, which can motivate you to stay focused and have more productive sessions. Simply put, it's a small app, but if used right, it can change your life.

The app consists of 2 HTML, 1 CSS, 1 SQL, 2 JS, and 1 Python files. It also has some static files, which include background photos and sounds used in the app.

The two HTML files are used to create one HTML page, but it seemed more convenient to divide them into two parts. The CSS contains all the styles used in the app, bootstrap is also used to make some features in the web app. The two JS files are employed to create the dynamic timer in the app and the audio player. The SQL file is used to store the quotes appearing on the website every time you refresh.

Lastly, the Python file is the Flask app that manages the routes in the web app. There is another Python file called instructions.py, but its only purpose is to store the quotes in the database, so it is only used once.

Some debated certain design choices

The first thing I encountered was the style of the webpage. Initially, I thought it would be better to include a stop button to pause the timer and play it again. However, upon considering the major goal of this project, it seemed more effective not to have this button and create an environment where users feel committed without an alternative choice readily available. Once the timer is initiated, the idea is to encourage users to keep working without the option to pause easily.

While you can refresh the page or even change the timer to stop it, starting again might not be satisfying for you as a user. You might prefer to persist with your work and witness the timer reaching 00:00 rather than repeatedly starting afresh. Initiating a new session in the middle might make the user feel as if something went wrong, as if the session wasn't completed, or as if it hadn't started at all. The absence of a pause button aims to motivate the user to be more determined to finish the task. I've personally tried this approach, and it worked amazingly well for me. I hope it proves useful for others too.


