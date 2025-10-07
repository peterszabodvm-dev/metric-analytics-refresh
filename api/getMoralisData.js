export default async function handler(req, res) {
    try {
        res.status(200).send('');
    } catch (error) {
        res.status(500).send('Unexpected error');
    }
}