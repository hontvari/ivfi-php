import { StorageKey } from '../constant';

/** View and volume preferences are optional when the browser restricts storage. */
export function readPreference(name: string): string | null
{
	try {
		return localStorage.getItem(`${StorageKey}.${name}`);
	} catch {
		return null;
	}
}

export function writePreference(name: string, value: string): void
{
	try {
		localStorage.setItem(`${StorageKey}.${name}`, value);
	} catch {
		/* The current page can still use the chosen setting. */
	}
}
