const wordList = document.getElementById("wordList");
const saveWords = document.getElementById("saveWords");

// 保存
saveWords.addEventListener("click", () => {

    localStorage.setItem(
        "maskWords",
        wordList.value
    );

    alert("保存しました😊");

});

// 読み込み
window.addEventListener("load", () => {

    const saved =
        localStorage.getItem("maskWords");

    if (saved) {

        wordList.value = saved;

    }

});