import express, { Request, Response } from 'express';
import dotenv from 'dotenv';
import cors from 'cors';

// Load environment variables from .env file
dotenv.config();

// Get the port from environment variables or default to 4000
const port = Number(process.env.PORT) || 4000;

// Create an Express application
const app = express();

// Enable CORS for all origins
app.use(cors());
// Alternatively, to restrict to a specific origin such as your local front end
//const corsOptions: CorsOptions = {
//  origin: 'http://localhost:3000',
//  methods: ['GET ,POST],
//}
//app.use(cors(corsOptions));

// Enable JSON parsing for incoming requests
app.use(express.json());

// Define a get route at the root URL
app.get('/', (req: Request, res: Response) => {
	res.send('Hello World!');
})

// Start the server and listen on the specified port
app.listen(port, () => {
	console.log(`App listening at http://localhost:${port}`);
})

const shades = ['50', '100', '200', '300', '400', '500', '600', '700', '800', '900', '950'];
const colors = ['slate', 'gray', 'zinc', 'neutral', 'stone', 'red', 'orange', 'amber', 'yellow', 'lime', 'green', 'emerald', 'teal', 'cyan', 'sky', 'blue', 'indigo', 'violet', 'purple', 'fuchsia', 'pink', 'rose'];

const getColors = (): {color: string, sample: string[]} => {

	const index = Math.floor(Math.random() * colors.length)
	const color = colors[index];

	const offset = Math.floor(Math.random() * 4) - 4 // random offset between -4 and 0

	const sample = Array.from({ length: 5 }, (_, i) => {
		// circular wrap using modulo
		const sampleIndex = (index + i + offset + colors.length) % colors.length;
		return colors[sampleIndex];
	});

	console.log({color, sample});
	return { color: color, sample: sample };
}

const getShades = (): {shade: string, sample: string[]} => {

	const index = Math.floor(Math.random() * shades.length);

	const shade = shades[index];

	const minStart = Math.max(0, index - 4);
	const maxStart = Math.min(index, shades.length -5);

	const start = Math.floor(Math.random() * (maxStart - minStart + 1)) + minStart;

	const sample = shades.slice(start, start + 5);

	console.log({shade, sample});
	return { shade: shade, sample: sample };
}

app.get('/info', (req: Request, res: Response) => {
	const colorInfo = getColors();
	const shadeInfo = getShades();

	res.send({colorInfo: colorInfo, shadeInfo: shadeInfo});
})
