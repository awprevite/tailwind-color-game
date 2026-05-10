import { getColorHex } from '../utils';

interface OptionProps {
    color: string;
    shade: string;
    onClick?: () => void;
}

const Option: React.FC<OptionProps> = ({ color, shade, onClick }) => {
    
    const bgColor = getColorHex(color, shade);

    return (
        <div 
            className='
                w-11 h-11 rounded-lg
                transition-transform duration-100
                hover:cursor-pointer 
                hover:scale-110 
                active:scale-90'
            style={{ backgroundColor: bgColor }}
            onClick={onClick}
        />
    )
}

interface OptionPanelProps {
    options: OptionProps[];
    onOptionClick: (color: string, shade: string) => void;
}

export const OptionPanel: React.FC<OptionPanelProps> = ({ options, onOptionClick }) => {

    return (
        <div className='w-xs flex flex-row items-center justify-center gap-4 bg-slate-800 rounded-lg p-4'>
            {options.map((option, index) => (
                <Option 
                    key={index} 
                    color={option.color} 
                    shade={option.shade}
                    onClick={() => onOptionClick(option.color, option.shade)}
                />
            ))}
        </div>

    )
}