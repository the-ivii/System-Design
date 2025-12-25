class MediaPlayer{
    playAudio(): void{
        console.log("Playing Audio");
    }
    playVideo(): void{
        console.log("Playing Video");
    }
}

class AudioPlayer extends MediaPlayer{
    playVideo(): void {
        throw new Error("Audio player cannot play video!");
    }
}

class VideoPlayer extends MediaPlayer{}

const audio = new AudioPlayer();
const video = new VideoPlayer();
audio.playAudio();
video.playAudio();
video.playVideo();
audio.playVideo();