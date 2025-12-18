import VideoItem from "./VideoItem.jsx";
import { useState, useEffect } from "react";
import axios from "axios";

// ПРИНИМАЕМ onVideoSelect здесь
function VideoList({ onVideoSelect }) {
    const [videos, setVideos] = useState([]);

    useEffect(() => {
        async function fetchVideos() {
            try {
                const res = await axios.get('https://0b1d254273603ec4.mokky.dev/videos');
                setVideos(res.data);
            } catch (e) {
                console.log("Ошибка загрузки:", e);
            }
        }
        fetchVideos();
    }, []);

    return (
        <div className="video-list">
            {videos.map((video) => (
                <VideoItem
                    key={video.id}
                    video={video}
                    onVideoSelect={onVideoSelect} // ПЕРЕДАЕМ ДАЛЬШЕ В КАРТОЧКУ
                />
            ))}
        </div>
    );
}

// ВОТ ЭТОЙ СТРОЧКИ У ТЕБЯ НЕ ХВАТАЕТ:
export default VideoList;