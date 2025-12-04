document.addEventListener("DOMContentLoaded", () => {
  const productCards = document.querySelectorAll(".card");
  let totalPrice = 0;

  // Make updateTotalPrice global inside DOMContentLoaded
  const updateTotalPrice = () => {
    totalPrice = 0;
    productCards.forEach((card) => {
      const qty = parseInt(card.querySelector(".quantity").textContent);
      const price = parseFloat(
        card.querySelector(".unit-price").textContent.replace(" $", "")
      );
      totalPrice += qty * price;
    });
    document.querySelector(".total").textContent = `${totalPrice} $`;
  };

  productCards.forEach((card) => {
    const quantityElement = card.querySelector(".quantity");
    const unitPriceElement = card.querySelector(".unit-price");
    const unitPrice = parseFloat(
      unitPriceElement.textContent.replace(" $", "")
    );
    const likeButton = card.querySelector(".fa-heart");
    const deleteButton = card.querySelector(".fa-trash-alt");
    const plusButton = card.querySelector(".fa-plus-circle");
    const minusButton = card.querySelector(".fa-minus-circle");

    let quantity = 0;

    // Plus button
    plusButton.addEventListener("click", () => {
      quantity++;
      quantityElement.textContent = quantity;
      updateTotalPrice();
    });

    // Minus button
    minusButton.addEventListener("click", () => {
      if (quantity > 0) {
        quantity--;
        quantityElement.textContent = quantity;
        updateTotalPrice();
      }
    });

    // Delete button
    deleteButton.addEventListener("click", () => {
      card.parentElement.removeChild(card);
      updateTotalPrice();
    });

    // Like button
    likeButton.addEventListener("click", () => {
      likeButton.classList.toggle("liked");
      likeButton.style.color = likeButton.classList.contains("liked")
        ? "red"
        : "black";
    });
  });

  // Initialize total
  updateTotalPrice();
});
