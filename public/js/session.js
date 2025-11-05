function changeVideo(quality) {
    const player = videojs('video');
    player.src({ src: quality, type: 'video/mp4' });
    player.play();
}