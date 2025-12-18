function VideoItem({ video, onVideoSelect }) {
    // Безопасно достаем ID из ссылки
    const videoId = video?.videoUrl?.split('youtu.be/')[1]?.split('?')[0];

    return (
        <div className="video-card" onClick={() => onVideoSelect(videoId)}>
            <div className="thumbnail-container">
                <img src={video.thumbnailUrl} alt={video.title} className="thumbnail-img" />
            </div>
            <div className="video-info">
                <div className="avatar" style={{background: video.customThemeColor}}></div>
                <div className="text-info">
                    <h3>{video.title}</h3>
                    <p>{video.channelName}</p>
                    {/* Добавь проверку для views, чтобы не было белого экрана */}
                    <p>{(video.views || 0).toLocaleString()} просмотров</p>
                </div>
            </div>
        </div>
    );
}
export default VideoItem;