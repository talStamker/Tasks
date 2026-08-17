import taskCheckBox from "../checkBox/taskCheBox";

export default function tasksort({ onChange, selected }) {
    const vars = ["Newest", "Oldest"];

    const onClick = [
        onChange,
        onChange
    ];

    return (
        <taskCheckBox
            vars={vars}
            onClick={onClick}
            type="radio"
            selected={selected}
        />
    );
}