export const formatDate = (date: string, lang: string) => {
    return new Intl.DateTimeFormat(lang, {
        dateStyle: 'medium',
        timeStyle: 'short'
    }).format(new Date(date));
}