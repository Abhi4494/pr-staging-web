import { ElementType } from "react";

type Props= {
    classNames?:string;
    label: string;
    Icon?: ElementType;
    iconClassNames?: string;
}

function Button({classNames, label, Icon, iconClassNames}: Props) {
    return ( 
        <button className={classNames}>
            <span>{label}</span>
            {Icon && <Icon className={`${iconClassNames ?? ''}`} />}
        </button>
     );
}

export default Button;