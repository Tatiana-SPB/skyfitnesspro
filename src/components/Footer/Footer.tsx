    export default function Footer (){
return (
<>
    <footer className="footer center">
        <a href="index.html">
            <img className="footer__logo" src="img/footer__logo.svg" alt="Интерьер.">
        </a>
        <div className="footer__content">
            <div className="footer__info">
                <div className="footer__item-1">
                    <h4 className="footer__menu">Меню</h4>
                    <nav>
                        <ul className="footer__list">
                            <li><a href="index.html" className="footer__link">Главная</a></li>
                            <li><a href="catalog.html" className="footer__link">Каталог</a></li>
                            <li><a href="cart.html" className="footer__link">Корзина</a></li>
                        </ul>
                    </nav>
                </div>

                <div className="footer__item-2">
                    <h4 className="footer__contacts">Контакты</h4>
                    <a href="tel:+79088008080" className="footer__link">+7 908 800 80 80</a>
                    <a href="mailto:help@interier.com" className="footer__link">help@interier.com</a>
                    <div className="footer__icons">
                        <a href="#"><svg viewBox="0 0 24.0005 14" xmlns="http://www.w3.org/2000/svg"
                                xmlns:xlink="http://www.w3.org/1999/xlink" width="24.000488" height="14.000000"
                                fill="none">
                                <path className="footer__icons-Vector" id="Vector-vk"
                                    d="M23.45 0.948C23.616 0.402 23.45 0 22.655 0L20.03 0C19.362 0 19.054 0.347 18.887 0.73C18.887 0.73 17.552 3.926 15.661 6.002C15.049 6.604 14.771 6.795 14.437 6.795C14.27 6.795 14.019 6.604 14.019 6.057L14.019 0.948C14.019 0.292 13.835 0 13.279 0L9.151 0C8.734 0 8.483 0.304 8.483 0.593C8.483 1.214 9.429 1.358 9.526 3.106L9.526 6.904C9.526 7.737 9.373 7.888 9.039 7.888C8.149 7.888 5.984 4.677 4.699 1.003C4.45 0.288 4.198 0 3.527 0L0.9 0C0.15 0 0 0.347 0 0.73C0 1.412 0.89 4.8 4.145 9.281C6.315 12.341 9.37 14 12.153 14C13.822 14 14.028 13.632 14.028 12.997L14.028 10.684C14.028 9.947 14.186 9.8 14.715 9.8C15.105 9.8 15.772 9.992 17.33 11.467C19.11 13.216 19.403 14 20.405 14L23.03 14C23.78 14 24.156 13.632 23.94 12.904C23.702 12.18 22.852 11.129 21.725 9.882C21.113 9.172 20.195 8.407 19.916 8.024C19.527 7.533 19.638 7.314 19.916 6.877C19.916 6.877 23.116 2.451 23.449 0.948L23.45 0.948Z"
                                    fillRule="evenodd" />
                            </svg>
                        </a>
                        <a href="#"><svg viewBox="0 0 21 17.6757" xmlns="http://www.w3.org/2000/svg"
                                xmlns:xlink="http://www.w3.org/1999/xlink" width="21.000000" height="17.675659"
                                fill="none">
                                <path className="footer__icons-Vector" id="Vector-tg"
                                    d="M19.2952 0.200894L0.690166 7.4125C-0.0585332 7.74834 -0.311764 8.42087 0.509205 8.78587L5.28219 10.3105L16.8227 3.14143C17.4528 2.69136 18.0979 2.81137 17.5428 3.30647L7.63107 12.3272L7.31972 16.1448C7.6081 16.7342 8.13614 16.737 8.47296 16.444L11.2152 13.8359L15.9117 17.3709C17.0025 18.02 17.596 17.6011 17.8307 16.4114L20.9112 1.74952C21.231 0.285058 20.6856 -0.360199 19.2952 0.200894Z"
                                    fillRule="nonzero" />
                            </svg>
                        </a>
                        <a href="#"><svg viewBox="0 0 19 18" xmlns="http://www.w3.org/2000/svg"
                                xmlns:xlink="http://www.w3.org/1999/xlink" width="19.000000" height="18.000000"
                                fill="none">
                                <path className="footer__icons-Vector" id="Vector-ya"
                                    d="M11.3321 10.7357C9.83927 12.195 9.7307 14.0143 9.60177 18C13.5239 18 16.2314 17.9871 17.6293 16.7014C18.9864 15.3771 19 12.69 19 9.09643C14.7928 9.225 12.8725 9.32143 11.3321 10.7357ZM-1.52588e-05 9.09643C-1.52588e-05 12.69 0.0135561 15.3771 1.3707 16.7014C2.76856 17.9871 5.47606 18 9.3982 18C9.26248 14.0143 9.1607 12.195 7.66784 10.7357C6.12749 9.32143 4.20713 9.21857 -1.52588e-05 9.09643ZM9.3982 0C5.48284 0 2.76856 0.0128571 1.3707 1.29857C0.0135561 2.62286 -1.52588e-05 5.31 -1.52588e-05 8.90357C4.20713 8.775 6.12749 8.67857 7.66784 7.26429C9.1607 5.805 9.26927 3.98571 9.3982 0ZM11.3321 7.26429C9.83927 5.805 9.7307 3.98571 9.60177 0C13.5239 0 16.2314 0.0128571 17.6293 1.29857C18.9864 2.62286 19 5.31 19 8.90357C14.7928 8.775 12.8725 8.67857 11.3321 7.26429Z"
                                    fillRule="nonzero" />
                            </svg>
                        </a>
                    </div>
                </div>
            </div>

            <form className="footer__form">
                <p className="footer__text">Получайте наши новости и обновления</p>
                <input className="footer__input" type="email" placeholder="Ваш e-mail">
                <button className="footer__btn">Подписаться</button>
            </form>
        </div>
    </footer>
</>
)}