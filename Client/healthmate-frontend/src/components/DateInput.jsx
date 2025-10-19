export default function DateInput({ label, ...props }) {
  return <Input type="datetime-local" label={label} {...props} />;
}
import Input from "./Input.jsx";