function Footer() {
    return (
        <footer className="main-footer">
            <div className="footer-container">
                <div className="footer-top">
                    <div className="footer-brand">
                        <i className="fas fa-play" style={{ color: 'var(--color-primary)' }}></i>
                        <span>Tube Clone</span>
                    </div>
                    <nav className="footer-nav">
                        <a href="#">О проекте</a>
                        <a href="#">Правообладателям</a>
                        <a href="#">Условия</a>
                        <a href="#">Конфиденциальность</a>
                        <a href="#">Поддержка</a>
                    </nav>
                    <div className="footer-social">
                        <a href="#"><i className="fab fa-telegram"></i></a>
                        <a href="#"><i className="fab fa-vk"></i></a>
                        <a href="#"><i className="fab fa-youtube"></i></a>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>© 2025 Tube Clone. Сделано с любовью для контента.</p>
                    <div className="footer-lang">
                        <i className="fas fa-globe"></i>
                        <span>Русский</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}

export default Footer;