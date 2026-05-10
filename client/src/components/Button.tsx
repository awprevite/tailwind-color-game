import { motion } from 'framer-motion';
import { getColorHex } from '../utils';

interface ButtonProps {
    text: string;
    onClick: () => void;
}

export const Button: React.FC<ButtonProps> = ({ text, onClick }) => {
    return (
		<motion.button 
			className='bg-slate-800 py-2 px-4 rounded-lg text-slate-200 cursor-pointer'
			onClick={onClick}
			
			initial={{ opacity: 0, boxShadow: `0px 0px 0px ${getColorHex('purple', '500')}` }}
			animate={{ opacity: 1, boxShadow: `0px 0px 0px ${getColorHex('purple', '500')}` }}
			exit={{ opacity: 0 }}
			
			whileHover={{ 
				scale: 1.02, 
				boxShadow: `0px 0px 8px ${getColorHex('purple', '500')}`,
				transition: { duration: 0.1 }
			}}

			whileTap={{ 
        		scale: 0.95, 
        		transition: { duration: 0.1} 
    		}}
			
			transition={{ duration: 0.1 }} 
		>
			{text}
		</motion.button>
    )
}