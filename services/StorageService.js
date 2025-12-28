import AsyncStorage from '@react-native-async-storage/async-storage';

const KEYS = {
    USER_PROFILE: '@neurodrive_user_profile',
    SETTINGS: '@neurodrive_settings',
    NOTES: '@neurodrive_notes',
    CHAT_HISTORY: '@neurodrive_chat_history',
    ONBOARDING_COMPLETE: '@neurodrive_onboarding',
};

class StorageService {
    async saveUserProfile(profile) {
        try {
            await AsyncStorage.setItem(KEYS.USER_PROFILE, JSON.stringify(profile));
            return true;
        } catch (error) {
            console.error('Error saving profile:', error);
            return false;
        }
    }

    async getUserProfile() {
        try {
            const data = await AsyncStorage.getItem(KEYS.USER_PROFILE);
            return data ? JSON.parse(data) : null;
        } catch (error) {
            console.error('Error getting profile:', error);
            return null;
        }
    }

    async saveSettings(settings) {
        try {
            await AsyncStorage.setItem(KEYS.SETTINGS, JSON.stringify(settings));
            return true;
        } catch (error) {
            console.error('Error saving settings:', error);
            return false;
        }
    }

    async getSettings() {
        try {
            const data = await AsyncStorage.getItem(KEYS.SETTINGS);
            const defaults = { darkMode: true, haptics: true, language: 'hinglish' };
            return data ? { ...defaults, ...JSON.parse(data) } : defaults;
        } catch (error) {
            console.error('Error getting settings:', error);
            return { darkMode: true, haptics: true, language: 'hinglish' };
        }
    }

    async saveNotes(notes) {
        try {
            await AsyncStorage.setItem(KEYS.NOTES, JSON.stringify(notes));
            return true;
        } catch (error) {
            console.error('Error saving notes:', error);
            return false;
        }
    }

    async getNotes() {
        try {
            const data = await AsyncStorage.getItem(KEYS.NOTES);
            return data ? JSON.parse(data) : [];
        } catch (error) {
            console.error('Error getting notes:', error);
            return [];
        }
    }

    async addNote(note) {
        try {
            const notes = await this.getNotes();
            const newNote = {
                id: Date.now().toString(),
                ...note,
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString(),
            };
            notes.unshift(newNote);
            await this.saveNotes(notes);
            return newNote;
        } catch (error) {
            console.error('Error adding note:', error);
            return null;
        }
    }

    async updateNote(id, updates) {
        try {
            const notes = await this.getNotes();
            const index = notes.findIndex(n => n.id === id);
            if (index !== -1) {
                notes[index] = { ...notes[index], ...updates, updatedAt: new Date().toISOString() };
                await this.saveNotes(notes);
                return notes[index];
            }
            return null;
        } catch (error) {
            console.error('Error updating note:', error);
            return null;
        }
    }

    async deleteNote(id) {
        try {
            const notes = await this.getNotes();
            const filtered = notes.filter(n => n.id !== id);
            await this.saveNotes(filtered);
            return true;
        } catch (error) {
            console.error('Error deleting note:', error);
            return false;
        }
    }

    async saveChatHistory(messages) {
        try {
            const trimmedMessages = messages.slice(-50);
            await AsyncStorage.setItem(KEYS.CHAT_HISTORY, JSON.stringify(trimmedMessages));
            return true;
        } catch (error) {
            console.error('Error saving chat history:', error);
            return false;
        }
    }

    async getChatHistory() {
        try {
            const data = await AsyncStorage.getItem(KEYS.CHAT_HISTORY);
            return data ? JSON.parse(data) : [];
        } catch (error) {
            console.error('Error getting chat history:', error);
            return [];
        }
    }

    async setOnboardingComplete(complete = true) {
        try {
            await AsyncStorage.setItem(KEYS.ONBOARDING_COMPLETE, JSON.stringify(complete));
            return true;
        } catch (error) {
            console.error('Error setting onboarding:', error);
            return false;
        }
    }

    async isOnboardingComplete() {
        try {
            const data = await AsyncStorage.getItem(KEYS.ONBOARDING_COMPLETE);
            return data ? JSON.parse(data) : false;
        } catch (error) {
            console.error('Error checking onboarding:', error);
            return false;
        }
    }

    async clearAllData() {
        try {
            await AsyncStorage.multiRemove([
                KEYS.USER_PROFILE,
                KEYS.SETTINGS,
                KEYS.NOTES,
                KEYS.CHAT_HISTORY,
                KEYS.ONBOARDING_COMPLETE,
            ]);
            return true;
        } catch (error) {
            console.error('Error clearing data:', error);
            return false;
        }
    }
}

export default new StorageService();
