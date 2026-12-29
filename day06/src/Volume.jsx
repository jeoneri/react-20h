import { useState } from "react";

const VolumeButtons = ({ volume, onVolumeChange }) => {
    const handleMinus = () => {
        if (volume === 0) return;
        onVolumeChange(volume - 1);
    };

    const handlePlus = () => {
        if (volume === 10) return;
        onVolumeChange(volume + 1);
    };

    return (
        <>
            <button onClick={handleMinus}>-</button>
            <button onClick={handlePlus}>+</button>
        </>
    );
};

const VolumeText = ({ volume }) => {
    return (
        <p>볼륨: {volume}</p>
    );
};

const Volume = () => {
    const [volume, setVolume] = useState(5);
    
    return (
        <>
            <VolumeButtons volume={volume} onVolumeChange={setVolume} />
            <VolumeText volume={volume} />
        </>
    );
};

export default Volume;