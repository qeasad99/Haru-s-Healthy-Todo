let user = document.querySelector("#user"), //input
    add = document.querySelector("#add"), // +
    taskBoard = document.querySelector("#taskBoard"),//화면에 출력
    Message = document.querySelector("#Message");

let taskList = []; //입력한 내용을 배열에 추가

// //+버튼을 클릭하면
// add.addEventListener("click", () => {
//     // console.log("add");


//     //객체형태
//     let task = {
//         id: Date.now(),//삭제하기 위한 일련번호
//         taskContent: user.value, //입력한 내용
//         isComplete: false,//task-done클래스를 붙이기 위함
//     }

//     taskList.push(task); //입력하는 내용이 한개가 인고 여러개라서 배열에 담음
//     console.log(taskList);

//     render();



// })
//화면에 출력하는 함수
//taskList에 입력한 값이 들어있음
function render() {
    // console.log("render")


    //초기화
    taskBoard.innerHTML = "";


    taskList.forEach((task) => {

        console.log(task);

        card = ` <div class="task">
                    <div class="${task.isComplete ? "task-done" : ""}">${task.taskContent}</div>
                      <div class="icon">
                            <div onclick="complete(${task.id})"><i class="fa-solid fa-circle-check"></i></div>
                            <div onclick="deleteTask(${task.id})"><i class="fa-solid fa-circle-minus"></i></div>
                        </div>
                </div>
            </div>`

        taskBoard.innerHTML += card; //전에 입력한것도 출력하려면 누적

    });

}
function deleteTask(id) {
    // console.log("delete");

    taskList = taskList.filter((task) => {
        return task.id != id //task.id와  id가 같지 않으면 taskList에 다시 넣음


    });
    render();


}
//취소선
//check를 누르면 task-done클래스를 넣어서 취소선을 만듦
function complete(id) {
    // console.log(id);

    taskList.forEach((task) => {
        if (task.id == id) {
            // task.isComplete = true;
            task.isComplete = !task.isComplete;
        }


    })
    render();

    // 완료된 할 일 개수
    let count = taskList.filter((task) => {
        return task.isComplete;
    }).length;

    // navi 칸 가져오기
    let navi = document.querySelectorAll(".navi li");

    navi.forEach((item, index) => {
        if (index < count) {
            item.classList.add("on");
        } else {
            item.classList.remove("on");
        }
    });
    // 캐릭터 변경
    let characters = document.querySelectorAll(".card01 > div");

    characters.forEach((item, index) => {
        item.style.display = "none";

        if (index == Math.min(count, 5)) {
            item.style.display = "block";
        }
    });




}

function enter() {

    // 입력한 내용 가져오기
    let value = user.value;

    // 빈칸이면 추가하지 않기
    if (value.trim() == "") {
        return;
    }
    // 5개 이상이면 추가하지 않기
    if (taskList.length >= 5) {
        Message.style.display = "block";
        user.value = "";
        return;
    }

    // 객체 형태
    let task = {
        id: Date.now(),
        taskContent: value,
        isComplete: false,
    }

    // 배열에 추가
    taskList.push(task);

    console.log(taskList);

    // 화면에 출력
    render();

    // 입력창 비우기
    user.value = "";

    // 안내 문구 숨기기
    Message.style.display = "none";
}
// + 버튼을 클릭하면
add.addEventListener("click", () => {
    enter();
});


/* START 버튼 클릭 */
$(".button").on("click", function () {
    $(".start").fadeOut(500);
});