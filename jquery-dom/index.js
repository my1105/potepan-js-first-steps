$(function () {
  $("#greet").on("click", function () {
    const name = $("#name").val();

    if (name === "") {
      $("#msg").text("名前を入力してください");
      return;
    }

    $("#msg").text("こんにちは、" + name + "さん！");
  });
});