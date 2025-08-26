import { useState, useEffect, useRef } from "react";
import "./music.css"

function MusicPlayer() {
    const musicRef = useRef(null);

    let [songs, setSongs] = useState([]);
    let [currentSong, setCurrentSong] = useState(3);
    let [isPlaying, setIsPlaying] = useState(false);
    let [duration, setDuration] = useState("2:35");
    let [currentTime, setCurrentTime] = useState("0:00");
    let [stateIcon, setStateIcon] = useState("▶");

    useEffect(() => {
        fetch('src/music.json')
            .then(res => res.json())
            .then(data => {
                setSongs(Array.isArray(data) ? data : data.songs);
            })
            .catch(err => console.log(err));
    }, []);

    //functions
    const HandlePlay = () => {
        setStateIcon("⏸");
        musicRef.current.play();
        setIsPlaying(true);
    };
    const HandlePause = () => {
        setStateIcon("▶");
        musicRef.current.pause();
        setIsPlaying(false);
    };
    const MusicPlayPause = () => {
        if (isPlaying)
            HandlePause();
        else
            HandlePlay();
    };
    const NextMusic = () => {
        if (currentSong >= songs.length - 1) {
            setCurrentSong(0);
            setIsPlaying(false);
            MusicPlayPause();
        }
        else {
            setCurrentSong(currentSong + 1);
            setIsPlaying(false);
            MusicPlayPause();
        }
    }
    const PrevMusic = () => {
        if (currentSong <= 0) {
            setCurrentSong(songs.length - 1)
            setIsPlaying(false);
            MusicPlayPause();
        }
        else {
            setCurrentSong(currentSong - 1);
            setIsPlaying(false);
            MusicPlayPause();
        }
    }
    const ChangeSong = (myIndex) =>
    {
        setCurrentSong(myIndex);
        setIsPlaying(false);
        MusicPlayPause();
    }

    return (
        <>
            <div className="music-player">
                <div className="song-card">
                    <img src={songs.length > 0 ? songs[currentSong].image : "song not found"} alt="song image" />
                    <div className="music-bar">
                        <span>{currentTime}</span>
                        <input type="range" min="0" max={duration} value={currentTime} />
                        <span>{duration}</span>
                    </div>
                    <div className="controls">
                        <audio ref={musicRef} src={songs.length > 0 ? songs[currentSong].url : ""}></audio>
                        <button onClick={PrevMusic}>⏪</button>
                        <button onClick={MusicPlayPause}>{stateIcon}</button>
                        <button onClick={NextMusic}>⏩</button>
                    </div>
                    <h2>{songs.length > 0 ? songs[currentSong].title : "song not found"}</h2>
                    <span>{songs.length > 0 ? songs[currentSong].artist : "song not found"}</span>
                </div>
                <div className="my-playlist">
                    <ul id="playlist">
                        {
                            songs.map((song, index) => {
                                return (
                                    <li onClick={() => ChangeSong(index)}>
                                        {songs[index].title}
                                    </li>
                                )
                            })
                        }
                    </ul>
                </div>
            </div>
        </>
    )
}

export default MusicPlayer;