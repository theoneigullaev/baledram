import React, { useState } from 'react';
import Header from "./components/header.jsx";
import VideoList from "./components/videolist.jsx";
import Main from "./components/Main.jsx";
import Footer from "./components/footer.jsx";

function App() {
    // Состояние для хранения ID выбранного видео
    const [selectedVideoId, setSelectedVideoId] = useState(null);

    return (
        <div className="app-wrapper">
            <Header />
            <div style={{ display: 'flex' }}>
                <Main />
                {/* Передаем функцию в VideoList */}
                <VideoList onVideoSelect={(id) => setSelectedVideoId(id)} />
            </div>
            <Footer />

            {/* Модальное окно плеера */}
            {selectedVideoId && (
                <div className="video-overlay" onClick={() => setSelectedVideoId(null)}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                        <button className="close-btn" onClick={() => setSelectedVideoId(null)}>&times;</button>
                        <div className="iframe-wrapper">
                            <iframe
                                src={`https://www.youtube.com/embed/${selectedVideoId}?autoplay=1`}
                                title="Player"
                                frameBorder="0"
                                allow="autoplay; encrypted-media; picture-in-picture"
                                allowFullScreen
                            ></iframe>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

// ВОТ ЭТА СТРОЧКА СКОРЕЕ ВСЕГО ПРОПАЛА:
export default App;