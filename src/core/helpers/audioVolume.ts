import { readPreference, writePreference } from './preferences';

/** Audio has one saved volume across previews and the gallery, independent of video. */
export function getAudioVolume(): number
{
	let stored = readPreference('audioVolume');
	if(stored === null)
	{
		stored = readPreference('previewVolume') ?? '10';
		writePreference('audioVolume', stored);
	}
	const volume = Number(stored);
	return Number.isFinite(volume) && volume >= 0 && volume <= 100 ? volume / 100 : 0.1;
}

export function saveAudioVolume(volume: number): void
{
	writePreference('audioVolume', String(Math.round(volume * 100)));
}
