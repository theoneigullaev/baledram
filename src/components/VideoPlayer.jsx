import { useParams } from 'react-router-dom';

function VideoPlayer() {
    const { id } = useParams(); // Получаем ID видео из ссылки

    return (
        <div className="video-player-container" style={{ marginLeft: '220px', padding: '20px', width: '100%' }}>
            <div className="video-wrapper" style={{ maxWidth: '900px' }}>
                <iframe
                    width="100%"
                    height="500px"
                    src={`https://www.youtube.com/embed/${id}`}
                    title="YouTube video player"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    style={{ borderRadius: '12px' }}
                ></iframe>
                <h2>Название видео {id}</h2>
                <p>Описание и комментарии будут здесь...</p>
            </div>
        </div>
    );
}

export default VideoPlayer;