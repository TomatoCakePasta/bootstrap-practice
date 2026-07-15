const postalCodeInput = document.getElementById("exampleInputPostalCode");
const addressInput = document.getElementById("exampleInputAddress");

postalCodeInput.addEventListener("keydown", async (event) => {
    if (event.key !== "Enter") {
        return;
    }

    // Enterでフォーム送信されるのを防ぐ
    event.preventDefault();

    // 郵便番号取得
    const postalCode = postalCodeInput.value.replace("-", "");

    if (postalCode.length !== 7) {
        alert("郵便番号は7桁で入力してください。");
        return;
    }

    try {
        const response = await fetch(
            `https://zipcloud.ibsnet.co.jp/api/search?zipcode=${postalCode}`
        );

        const data = await response.json();

        if (data.results) {
            const result = data.results[0];

            addressInput.value =
                result.address1 +
                result.address2 +
                result.address3;
        } else {
            alert(data.message ?? "住所が見つかりませんでした。");
        }

    } catch (error) {
        console.error(error);
        alert("住所検索に失敗しました。");
    }
});