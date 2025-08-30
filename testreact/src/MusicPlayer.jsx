import { useState, useEffect, useRef } from "react";
import "./music.css"

function MusicPlayer() {
    const musicRef = useRef(null);

    let [songs, setSongs] = useState([]);
    let [currentSong, setCurrentSong] = useState(1);
    let [isPlaying, setIsPlaying] = useState(false);
    let [duration, setDuration] = useState(0);
    let [currentTime, setCurrentTime] = useState(0);
    let [stateIcon, setStateIcon] = useState("fa-solid fa-play");
    // let [liPlayIcon, setLiPlayIcon] = useState("fa-regular fa-circle-play");

    useEffect(() => {
        fetch('src/music.json')
            .then(res => res.json())
            .then(data => {
                setSongs(Array.isArray(data) ? data : data.songs);
            })
            .catch(err => console.log(err));

        const audio = musicRef.current;
        musicRef.current.addEventListener("loadedmetadata", () => setDuration(audio.duration));
        musicRef.current.addEventListener("timeupdate", () => setCurrentTime(audio.currentTime));
    }, []);

    //functions
    const HandlePlay = () => {
        setStateIcon("fa-solid fa-pause");
        musicRef.current.play();
        setIsPlaying(true);
    };
    const HandlePause = () => {
        setStateIcon("fa-solid fa-play");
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
    };
    const ChangeSong = (myIndex) => {
        setCurrentSong(myIndex);
        setIsPlaying(false);
        MusicPlayPause();
    };
    // const ChangeLISong = (myIndex) => {
    //     setCurrentSong(myIndex);
    //     setIsPlaying(false);
    //     MusicPlayPause();
    // };
    const Repeat = () => {
        setCurrentSong(currentSong);
        musicRef.current.currentTime = 0;
        setCurrentTime(0);
        musicRef.current.play();
        setIsPlaying(true);
        MusicPlayPause();
    };
    const ShuffleMusic = () => {
        let randomIndex = Math.floor(Math.random() * songs.length);
        setCurrentSong(randomIndex);
    };

    const HandleSeek = (event) => {
        musicRef.current.currentTime = event.target.value;
        setCurrentTime(event.target.value);
    };

    return (
        <>
            <div className="toolbar">
                <div className="my-profile">
                    <img src="src/assets/user3.jpg" alt="user profile" />
                    <div className="user">
                        <h3>Ayda Khorsand</h3>
                        <button>PREMIUM</button>
                    </div>
                </div>
                <ul>
                    <h3>LIBRARY</h3>
                    <li><i class="fa-regular fa-house"></i> Home</li>
                    <li><i class="fa-solid fa-headphones"></i> Songs</li>
                    <li><i class="fa-regular fa-images"></i> Albums</li>
                    <li><i class="fa-solid fa-microphone"></i> Artists</li>
                    <li><i class="fa-solid fa-heart"></i> Favorite</li>
                    <li><i class="fa-solid fa-bars-staggered"></i> Playlists</li>

                    <h3>DISCOVER</h3>
                    <li><i class="fa-solid fa-radio"></i> Radio</li>
                    <li><i class="fa-solid fa-podcast"></i> Podcasts</li>
                    <li><i class="fa-solid fa-magnifying-glass"></i> Brows</li>
                </ul>
            </div>
            <div className="seek-bar">
                <div className="container seek">
                    <div className="song-detail">
                        <img src={songs.length > 0 ? songs[currentSong].image : "image not found"} alt="song image" />
                        <div>
                            <h5>{songs.length > 0 ? songs[currentSong].title : "name not found"}</h5>
                            <h5>{songs.length > 0 ? songs[currentSong].artist : "artist not found"}</h5>
                        </div>
                    </div>
                    <div className="music-bar">
                        <div className="controll-btn">
                            <button onClick={PrevMusic}><i className="fa-solid fa-backward-step"></i></button>
                            <button onClick={MusicPlayPause}><i className={stateIcon}></i></button>
                            <button onClick={NextMusic}><i className="fa-solid fa-forward-step"></i></button>
                            {/* <button onClick={Repeat}><i className="fa-solid fa-repeat"></i></button> */}
                        </div>
                        <span>{currentTime}</span>
                        <input type="range" min="0" max={duration} value={currentTime} onChange={HandleSeek} />
                        <span>{duration}</span>
                        <button onClick={ShuffleMusic}><i className="fa-solid fa-shuffle"></i></button>
                    </div>
                    <button><i className="fas fa-heart"></i></button>
                </div>
            </div>
            <div className="aoudio-sec">
                <div className="music-section">
                    <div className="song-profile">
                        {/* Top Side */}
                        <div className="shadow-card">
                            <div className="song-card">
                                <h2>{songs.length > 0 ? songs[currentSong].title : "song not found"}</h2>
                                <span>{songs.length > 0 ? songs[currentSong].artist : "song not found"}</span>
                            </div>
                            <audio ref={musicRef} src={songs.length > 0 ? songs[currentSong].url : ""}></audio>
                        </div>
                        <img src={songs.length > 0 ? songs[currentSong].image : "song not found"} alt="song image" />
                        <img src={songs.length > 0 ? songs[currentSong].image : "song not found"} alt="song image" />
                    </div>

                    {/* Bottom Side */}
                    <div className="musics">
                        {/* Trendings */}
                        <div className="trendings">
                            <div className="trend-title">
                                <h4>Featured</h4>
                                <h2>Trending</h2>
                            </div>
                            <div className="trend-musics">
                                {
                                    songs.map((card, index) => {
                                        return (
                                            <div className="trend-card">
                                                <img onClick={() => ChangeSong(index)} src={songs.length > 0 ? songs[index].image : "song not found"} alt="music cover" />
                                                <h4>{songs.length > 0 ? songs[index].title : "song not found"}</h4>
                                                <span>{songs.length > 0 ? songs[index].artist : "song not found"}</span>
                                            </div>
                                        )
                                    })
                                }
                            </div>
                        </div>

                        {/* Playlists */}
                        <div className="playlist">
                            <section>
                                {/* <h3>Your Favourite Tracks</h3> */}
                                    <div className="music-section">
                                        <div className="music-list">
                                            <div className="my-playlist">
                                                <ul id="playlist">
                                                    {
                                                        songs.map((song, index) => {
                                                            return (
                                                                <li onClick={() => {
                                                                    ChangeSong(index)
                                                                }}>
                                                                    {index + 1 + " " + songs[index].title}
                                                                    <i class="fa-regular fa-circle-play"></i>
                                                                </li>
                                                            )
                                                        })
                                                    }
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                            </section>
                            <section>
                                {/* <h3>Litening history</h3> */}
                                    <div className="music-section">
                                        <div className="music-list">
                                            <div className="my-playlist">
                                                <ul id="playlist">
                                                    {
                                                        songs.map((song, index) => {
                                                            return (
                                                                <li onClick={() => {
                                                                    ChangeSong(index)
                                                                }}>
                                                                    {index + 1 + " " + songs[index].artist}
                                                                    <i class="fa-regular fa-circle-play"></i>
                                                                </li>
                                                            )
                                                        })
                                                    }
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                            </section>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default MusicPlayer;