import taskCheckBox from "../taskCheBox";

export default function taskseverty({ onChange, selected }) {
    const vars = ["Low", "Medium", "High", "Critical"];

    const onClick = [
        onChange,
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