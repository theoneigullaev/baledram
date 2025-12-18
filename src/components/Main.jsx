function Main() { // 1. Имя компонента с большой буквы
    return (
        <div className="main-content">
            <aside className="sidebar">
                <a href="#" className="active"><i className="fas fa-home"></i> Главная</a>
                <a href="#"><i className="fas fa-fire"></i> Популярное</a>
                <a href="#"><i className="fas fa-users"></i> Подписки</a>

                {/* 2. Стиль в виде объекта и комментарии в JSX */}
                <hr style={{ borderColor: '#444', margin: '10px 20px' }} />

                <a href="#"><i className="fas fa-history"></i> История</a>
            </aside>
        </div> // 3. Обязательно закрываем внешний div
    );
}

export default Main;