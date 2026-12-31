var questions001 = ["WWW stands for?", "Which software is used to view web pages?", "ISP stands for?", "CSS stands for?", "HTML stands for?", "The company behind Windows operating system?", "Who created Javascript?", "The company behind Chrome web browser?", "Name a popular version control system", "Which tag is used to link an image in a HTML page?"];
var solution001 = ["World Wide Web", "Web Browser", "Internet Service Provider", "Cascading Style Sheet", "Hyper Text Markup Language", "Microsoft", "Brendan Eich", "Google", "Git",  "img"];
var random001 = Math.floor(Math.random() * questions001.length);

        function submit001() {
            var b = input001.value;
            if (random001 == 0 && b == solutions001[0]) {
                alert(document.getElementById("answer001").innerHTML = "Correct answer");
                document.getElementById("button001").innerHTML = "<button onclick=btn001()>Next</button>";
                document.getElementById("disappear001").innerHTML = "";

            } else if (random001 == 1 && b == solution001[1]) {
               alert(document.getElementById("answer001").innerHTML = "Correct answer");
                document.getElementById("button001").innerHTML = "<button onclick=btn001()>Next</button>";
                document.getElementById("disappear001").innerHTML = "";

            } else if (random001 == 2 && b == solution001[2]) {
                alert(document.getElementById("answer001").innerHTML = "Correct answer");
                document.getElementById("button001").innerHTML = "<button onclick=btn001()>Next</button>";
                document.getElementById("disappear001").innerHTML = "";

            } else if (random001 == 3 && b == solution001[3]) {
                alert(document.getElementById("answer001").innerHTML = "Correct answer");
                document.getElementById("button001").innerHTML = "<button onclick=btn001()>Next</button>";
                document.getElementById("disappear001").innerHTML = "";
            } else if (random001 == 4 && b == solution001[4]) {
                alert(document.getElementById("answer001").innerHTML = "Correct answer");
                document.getElementById("button001").innerHTML = "<button onclick=btn001()>Next</button>";
                document.getElementById("disappear001").innerHTML = "";
            } else if (random001 == 5 && b == solution001[5]) {
                alert(document.getElementById("answer001").innerHTML = "Correct answer");
                document.getElementById("button001").innerHTML = "<button onclick=btn001()>Next</button>";
                document.getElementById("disappear001").innerHTML = "";
            } else if (random001 == 6 && b == solution001[6]) {
                alert(document.getElementById("answer001").innerHTML = "Correct answer");
                document.getElementById("button001").innerHTML = "<button onclick=btn001()>Next</button>";
                document.getElementById("disappear001").innerHTML = "";
            } else if (random001 == 7 && b == solution001[7]) {
                alert(document.getElementById("answer001").innerHTML = "Correct answer");
                document.getElementById("button001").innerHTML = "<button onclick=btn001()>Next</button>";
                document.getElementById("disappear001").innerHTML = "";
            } else if (random001 == 8 && b == solution001[8]) {
                alert(document.getElementById("answer001").innerHTML = "Correct answer");
                document.getElementById("button001").innerHTML = "<button onclick=btn001()>Next</button>";
                document.getElementById("disappear001").innerHTML = "";
            } else if (random001 == 9 && b == solution001[9]) {
                alert(document.getElementById("answer001").innerHTML = "Correct answer");
                document.getElementById("button001").innerHTML = "<button onclick=btn001()>Next</button>";
                document.getElementById("disappear001").innerHTML = "";
            } else if (seconds == 0) {
                alert(document.getElementById("answer001").innerHTML = "Time is over");
                document.getElementById("disappear001").innerHTML = "";
            }
            else {
                alert(document.getElementById("answer001").innerHTML = "Incorrect answer");
                document.getElementById("button001").innerHTML = "<button onclick=btn001()>Next</button>";
                document.getElementById("disappear001").innerHTML = "";
            }
        }

        document.getElementById("name001").innerHTML = questions001[random001];

        function btn001() {
            random001 = Math.floor(Math.random() * questions001.length);
            document.getElementById("name001").innerHTML = questions001[random001];
            document.getElementById("button001").innerHTML = "";
            document.getElementById("disappear001").innerHTML = "<input type=text id=input001 size=40/><br><br><button onclick=submit001()>Submit</button>";
            document.getElementById("answer001").innerHTML = "";
        }
        
        var seconds = document.getElementById("countdown").textContent;
        var countdown = setInterval(function(){
            seconds--;
            (seconds == 1) ? document.getElementById("plural").textContent = "" : document.getElementById("plural").textContent = "s" ;
            document.getElementById("countdown").textContent = seconds;
            if (seconds <= 0) clearInterval(countdown);
            if (seconds == 0) {
                alert("Time is over");
            }
        
        },1000);