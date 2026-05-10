import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { Button } from './components/Button';
import { OptionPanel } from './components/Options';
import { Answer } from './components/Answer';
import { getColorHex } from './utils';
import colors from 'tailwindcss/colors';

export default function App() {
    const [state, setstate] = useState<'start' | 'countdown' | 'color' | 'shade' | 'end'>('start');

    const [color, setcolor] = useState<string>('slate');
    const [shade, setshade] = useState<string>('900');
	const [bgColor, setBgColor] = useState<string>(getColorHex('slate', '900'));
    
    const [countDownNum, setCountDownNum] = useState<number>(3);
    const [timer, setTimer] = useState<number>(0);

	const [text, setText] = useState<string>('');

	const [target, setTarget] = useState<{color: string, shade: string}>({color: '', shade: ''});
	const [colorOptions, setColorOptions] = useState<{color: string, shade: string}[]>([{color: '', shade: ''}]);
	const [shadeOptions, setShadeOptions] = useState<{color: string, shade: string}[]>([{color: '', shade: ''}]);

	// Retrieve target and options from server
	const getInfo = async () => {
		const res = await fetch('http://localhost:4000/info');
		const info = await res.json();

		const targetColor = info.colorInfo.color;
		const targetShade = info.shadeInfo.shade;

		setTarget({color: targetColor, shade: targetShade});

		const colors = info.colorInfo.sample.map((color: string) => ({color, shade: '500'}));
		const shades = info.shadeInfo.sample.map((shade: string) => ({color: targetColor, shade}));

		setColorOptions(colors);
		setShadeOptions(shades);
	}

    const handleStart = () => {
        setstate('countdown');
        setCountDownNum(3);
        setTimer(0);
		setText('');
		getInfo();
    };

    const handleColorClick = (color: string) => {
        setcolor(color);
		setshade('500');
        setstate('shade');
		setText(`Shade: ${target.shade}`);
		setShadeOptions(shadeOptions.map(option => ({color: color, shade: option.shade})));
    };

    const handleShadeClick = (shade: string) => {
        setshade(shade);
        
		const targetColor = getColorHex(target.color, target.shade);
        setBgColor(targetColor);
		setText('');

		setstate('end');
    };

	const handleFinish = () => {
		setstate('start');
		setcolor('slate');
		setshade('900');
		setBgColor(getColorHex('slate', '900'));
		setText('');
	}

	// Countdown
    useEffect(() => {
        if (state === 'countdown') {
			if (countDownNum === 3) {
				setTimeout(() => {}, 1000);
			}
			if (countDownNum > 0) {
				const t = setTimeout(() => setCountDownNum(countDownNum - 1), 1000);
				return () => clearTimeout(t);
			} else {
				setText(`Hue: ${target.color.toUpperCase()}`);
				setstate('color');
			}
		}
    }, [countDownNum, state]);

    // Timer
    useEffect(() => {
        if (state === 'color' || state === 'shade') {
            const interval = setInterval(() => setTimer(prev => prev + 0.01), 10);
            return () => clearInterval(interval);
        }
    }, [state]);

	const calculateScore = (): string => {
		const colorKeys = Object.keys(colors);
		const targetColorIndex = colorKeys.indexOf(target.color);
		const colorIndex = colorKeys.indexOf(color);
		const colorDiff = Math.abs(targetColorIndex - colorIndex);

		const shadeKeys = Object.keys(colors[color as keyof typeof colors]) as any;
		const targetShadeIndex = shadeKeys.indexOf(target.shade);
		const shadeIndex = shadeKeys.indexOf(shade);
		const shadeDiff = Math.abs(targetShadeIndex - shadeIndex);

		console.log({colorDiff, shadeDiff});

		return (timer * (1 + colorDiff / 2) * (1 + shadeDiff / 2)).toFixed(2);
	}

return (
  <div className='relative flex flex-col items-center justify-center w-screen h-screen bg-slate-900'>

    {/* Answer (stays mounted) */}
    <Answer bgColor={bgColor} color={color} shade={shade} />

    {/* Timer (stays mounted, fades when inactive) */}
    <AnimatePresence>
      {['color', 'shade', 'end'].includes(state) && (
        <motion.div
			key='timer'
			className='absolute top-50 text-4xl text-slate-200'
			initial={{ opacity: 0 }}
			animate={{ opacity: 1 }}
			exit={{ opacity: 0 }}
			transition={{ duration: 1 , ease: 'easeInOut'}}
        >
          {timer.toFixed(2)}s
        </motion.div>
      )}
    </AnimatePresence>

    {/* Prompt (persistent container, animated content) */}
    <AnimatePresence mode='wait'>
      {(state === 'color' || state === 'shade' || state === 'end') && (
        <motion.div
			key={text}
			className='absolute top-120 text-3xl text-slate-200'
			initial={{ opacity: 0, transition: { delay: 2} }}
			animate={{ opacity: 1 }}
			exit={{ opacity: 0 }}
			transition={{ duration: 0.2 , ease: 'easeInOut'}}
        >
          {text}
        </motion.div>
      )}
    </AnimatePresence>

    <AnimatePresence mode='wait'>

      {/* START */}
      {state === 'start' && (
          <Button text='Start Game' onClick={handleStart} />
      )}

      {/* COUNTDOWN */}
      {state === 'countdown' && (
        <motion.div
          key={`count-${countDownNum}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className='absolute inset-0 flex items-center justify-center text-9xl font-black text-slate-200'
        >
          {countDownNum}
        </motion.div>
      )}

      {/* COLOR OPTIONS */}
      {state === 'color' && (
        <motion.div
          key='color'
          initial= {{ opacity: 0 }}
          animate= {{ opacity: 1 }}
          exit= {{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className='absolute inset-0 flex items-center justify-center'
        >
          <OptionPanel
            options={colorOptions}
            onOptionClick={(color) => handleColorClick(color)}
          />
        </motion.div>
      )}

      {/* SHADE OPTIONS */}
      {state === 'shade' && (
        <motion.div
          key='shade'
          initial= {{ opacity: 0 }}
          animate= {{ opacity: 1 }}
          exit= {{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className='absolute inset-0 flex items-center justify-center'
        >
          <OptionPanel
            options={shadeOptions}
            onOptionClick={(_, shade) => handleShadeClick(shade)}
          />
        </motion.div>
      )}

      {/* END SCREEN OVERLAY ELEMENTS */}
      {state === 'end' && (
        <motion.div
          key='end-overlay'
          className='absolute top-130 flex flex-col items-center gap-6'
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
			exit= {{ opacity: 0 }}
            transition={{ delay: 2, duration: 1 , ease: 'easeInOut'}}
            className="text-5xl font-bold text-slate-200"
          >
            {color === target.color && shade === target.shade
              ? '✓ PERFECT!'
              : '✗ ALMOST'}
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
			exit= {{ opacity: 0 }}
            transition={{ delay: 2.5, duration: 1 , ease: 'easeInOut'}}
            className='text-3xl text-slate-200'
          >
            {`Score: ${calculateScore()}`}
          </motion.div>

            <Button text='Finish' onClick={handleFinish} />

        </motion.div>
      )}

    </AnimatePresence>
  </div>
);
}