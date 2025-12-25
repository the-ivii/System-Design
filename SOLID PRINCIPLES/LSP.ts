interface AudioPlayer{
    playAudio(): void;
}
interface VideoPlayable extends AudioPlayer{
    playVideo(): void;
}
class VideoPlayer implements VideoPlayable{
    playAudio(): void{
        console.log("Playing Audio");
    }
    playVideo(): void{
        console.log("Playing Video");
    }
}
class Audio implements AudioPlayer{
    playAudio(): void {
        console.log("Playing Audio");
    }
}
const audio = new Audio();
const video = new VideoPlayer();
audio.playAudio();
video.playAudio();
video.playVideo();