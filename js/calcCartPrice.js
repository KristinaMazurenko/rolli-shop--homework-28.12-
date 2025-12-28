function calcCartPriceAndDelivery() {
    const cartWrapper = document.querySelector('.cart-wrapper');
    const priceElements = cartWrapper.querySelectorAll('.price__currency');
    const totalPriceEl = document.querySelector('.total-price');
    const deliveryCost = document.querySelector('.delivery-cost');
    const cartDelivery = document.querySelector('[ data-cart-delivery]');

    let priceTotal = 0;

    priceElements.forEach(function (item) {
        // находим количество товара
        const amountEl = item.closest('.cart-item').querySelector('[data-counter]');
        // добавляем стоимость товара в общую стоимость
        priceTotal +=  parseInt(item.innerText) * parseInt(amountEl.innerText);
    });
    // отображаем цену на странице
    totalPriceEl.innerText = priceTotal;

    // скрывает / отображает блок со стоимостью доставки
    if (priceTotal > 0) {
        cartDelivery.classList.remove('none');
    } else {
        cartDelivery.classList.add('none');
    }

    // указывает стоимость доставки
    if (priceTotal >= 600) {
        deliveryCost.classList.add('free');
        deliveryCost.innerText = 'бесплатно';
        
    } else {
        deliveryCost.classList.remove('free');
        deliveryCost.innerText = '250 ₽';

    }
}