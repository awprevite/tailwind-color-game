import { getColorHex } from '../utils';
import { motion } from 'framer-motion';

interface AnswerProps {
    color?: string;
    shade?: string;
    bgColor?: string;
}

export const Answer = ({ bgColor=getColorHex('slate', '900'), color='slate', shade='900' }: AnswerProps) => {

    return (
        <motion.div 
            animate={{ backgroundColor: bgColor }}
            transition={{ duration: 1, ease: 'easeInOut', delay: 1 }}
            className='absolute top-70 w-50 h-50 rounded-lg'
        >
            <motion.div 
                animate={{ backgroundColor: getColorHex(color, shade) }}
                transition={{ duration: 1 , ease: 'easeInOut'}}
                className='absolute top-10 left-10 w-30 h-30 rounded-lg'
            />
        </motion.div>
    )
}