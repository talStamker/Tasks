import taskCheckBox from "../taskCheBox";

export default function taskstatus({ onChange, selected }) {
    const vars = ["Open", "Investigating", "Resolved"];

    const onClick = [
        onChange,
        onChange,
        onChange
    ];

    return (
        <taskCheckBox
            vars={vars}
            onClick={onClick}
            type="checkbox"
            selected={selected}
        />
    );
}