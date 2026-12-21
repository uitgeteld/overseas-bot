interface Categories {
    [key: string]: string;
}

const categories: Categories = {
    util: '🔧 Utility',
    voice: '🎤 Voice',
};

export const categorizer = {
    categories,
    getCategoryName(folderName: string): string {
        return categories[folderName] || `📁 ${folderName}`;
    }
};
