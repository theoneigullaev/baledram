function Header() {

    return (

        <header>
            <i
                className="fas fa-play"
                style={{ color: "var(--color-primary)" }}
            ></i>


            <div className="search-bar">
                <input type="text" placeholder="Найти видео..."/>
                <button className="search-btn"><i className="fas fa-search"></i></button>
            </div>

            <div className="user-actions">
                <button className="upload-btn" title="Загрузить видео">
                    <i className="fas fa-upload"></i> <span className="desktop-only">Загрузить</span>
                </button>
                <div className="profile-icon">
                    <i className="fas fa-user-circle"></i>
                </div>
            </div>
        </header>


    );

}
export default Header;