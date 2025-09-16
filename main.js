class Quiz {
  constructor() {
    this.currentQuestion = 0;
    this.score = 0;
    this.playerName;
    console.log("started");

    this.questions = [
      {
        text: "what is used to structure websites",
        number: 1,
        input: "text",
        choices: [],
        answer: "html",
      },
      {
        text: "what is used to decorate websites",
        number: 2,
        input: "radio",
        choices: ["html", "css", "js"],
        answer: "css",
      },
      {
        text: "what is used to give interactivity to websites",
        number: 3,
        choices: ["html", "css", "js"],
        input: "radio",
        answer: "JS",
      },
      {
        text: "HTML documents start with the _________ tag",
        number: 4,
        input: "text",
        choices: [],
        answer: "html",
      },
      {
        text: "True or false HTTPS is more secure than HTTP?",
        number: 5,
        input: "radio",
        choices: ["true", "false"],
        answer: "true",
      },
      {
        text: "what should you do to close the p tag ",
        number: 6,
        choices: [],
        input: "text",
        answer: "</p>",
      },
      {
        text: "Which of the following are importance of security?",
        number: 7,
        input: "checkbox",
        cnumber: "4",
        choices: ["confidentiality", "integrity", "authentication", "fancy"],
        answer: "confidentiality,integrity,authentication",
      },
      {
        text: "What is in the image can be shown by the _____ tag?",
        number: 8,
        resource: "Screenshot 2025-08-22 232932.png",
        input: "text",
        choices: [],
        answer: "<title>",
      },
    ];
    this.joinWithHtml();
    this.addEvtListeners();
    this.displayQn(this.currentQuestion);
  }
  joinWithHtml() {
    console.log("joined");
    this.QnNumber = document.getElementById("qnnumber");
    this.Qntext = document.getElementById("qntext");
    this.QnResource = document.getElementById("qnresource");
    this.answersDiv = document.getElementById("ansdiv");
    this.btn = document.getElementById("subBtn");
    this.playerNameTb = document.getElementById("nameinput");
    this.resDiv = document.getElementById("res");
    this.qnCard = document.getElementById("qncard");
  }
  addEvtListeners() {
    this.btn.addEventListener("click", () => this.markQn(this.currentQuestion));
    this.playerNameTb.addEventListener("input", () => this.UpdateName());
  }

  UpdateName() {
    this.playerName = this.playerNameTb.value;
    console.log(this.playerName);
  }

  displayQn(currentQuestion) {
    if (currentQuestion < this.questions.length) {
      this.Qntext.innerText = this.questions[currentQuestion].text;
      this.QnNumber.innerText = this.questions[currentQuestion].number;
      if (
        this.questions[this.currentQuestion].resource !== null &&
        this.questions[this.currentQuestion].resource !== undefined
      ) {
        this.QnResource.innerHTML =
          "<img src='" + this.questions[this.currentQuestion].resource + "'/>";
      } else {
        this.QnResource.innerHTML = "";
      }
      if (this.questions[this.currentQuestion].choices.length != 0) {
        this.answersDiv.innerHTML = "";
        this.questions[this.currentQuestion].choices.forEach((choice) => {
          this.answersDiv.innerHTML +=
            '<div class="calign"><input type = "' +
            this.questions[this.currentQuestion].input +
            '" class="form-control" name= "qn' +
            currentQuestion +
            '" value="' +
            choice +
            '" id="qn' +
            this.currentQuestion +
            '">' +
            '<label for = id="qn' +
            this.currentQuestion +
            '">' +
            choice +
            "</label> </div>";
        });
      } else {
        this.answersDiv.innerHTML =
          '<input type = "' +
          this.questions[this.currentQuestion].input +
          '" class="form-control stb" value="" id="qn' +
          this.currentQuestion +
          '">';
      }
    } else {
      this.qnCard.classList.add("hidden");
      this.resDiv.classList.remove("hidden");
      document.getElementById("reshead").innerText =
        "Congratulations " + this.playerName;
      document.getElementById("resscore").innerText =
        "You scored " + this.score + " out of " + this.questions.length;
      console.log("Your score is" + this.score);
    }
  }
  async showAlert(status, messageh, message) {
    const toast = window.Swal.mixin({
      toast: true,
      position: "top",
      showConfirmButton: false,
      timer: 3000,
      padding: "2em",
    });
    toast.fire({
      icon: status,
      title: messageh,
      text: message,
      padding: "1em",
    });
  }
  markQn(currentQuestion, userAnswer) {
    if (this.questions[currentQuestion].input === "text") {
      var userAnswer = document.getElementById(
        "qn" + this.currentQuestion
      ).value;
    } else if (this.questions[currentQuestion].input === "radio") {
      if (
        document.querySelector(
          'input[name="qn' + this.currentQuestion + '"]:checked'
        )
      ) {
        var userAnswer = document.querySelector(
          'input[name="qn' + this.currentQuestion + '"]:checked'
        ).value;
      } else {
        this.showAlert("error", "No Answer", "Please select an answer");
        return;
      }
    } else {
      var ansArr = [];
      if (
        !document.querySelector(
          'input[name="qn' + this.currentQuestion + '"]:checked'
        )
      ) {
        this.showAlert("error", "No Answer", "Please select an answer");
        return;
      }
      var userAnswerCB = document.querySelectorAll(
        'input[name="qn' + this.currentQuestion + '"]:checked'
      );

      userAnswerCB.forEach((answer) => {
        ansArr.push(answer.value);
        userAnswer = ansArr.toString();
      });

      console.log("hhh");
    }

    console.log("Question " + currentQuestion + userAnswer);
    if (
      this.questions[currentQuestion].answer.toLowerCase() ===
      userAnswer.toLowerCase()
    ) {
      console.log(userAnswer);
      this.score++;
      this.showAlert("success", "Correct", "Your Answer is Correct");
    } else {
      this.showAlert(
        "error",
        "Wrong",
        "Your Answer is Wrong the correct is " +
          this.questions[currentQuestion].answer.toLowerCase()
      );
    }
    this.currentQuestion++;
    this.displayQn(this.currentQuestion);
  }
}
new Quiz();
