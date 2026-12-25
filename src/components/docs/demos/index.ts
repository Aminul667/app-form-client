import { ComponentType } from "react";
import CheckboxDemo from "./checkbox";
import CheckboxGroupDemo from "./checkbox-group";
import ComboboxDemo from "./combobox";
import DatePickerDemo from "./date-picker";
import FileUploaderDemo from "./file-uploader";
import InputFieldDemo from "./input-field";
import InputFieldArrayDemo from "./input-field-array";
import MultiSelectDemo from "./multi-select";
import PasswordFieldDemo from "./password-field";
import RadioGroupDemo from "./radio-group";
import SelectDemo from "./select";
import SwitchDemo from "./switch";
import TextareaDemo from "./textarea";

/** Live demo for each component page, keyed by slug. */
export const demos: Record<string, ComponentType> = {
  "input-field": InputFieldDemo,
  "password-field": PasswordFieldDemo,
  textarea: TextareaDemo,
  checkbox: CheckboxDemo,
  "checkbox-group": CheckboxGroupDemo,
  switch: SwitchDemo,
  "radio-group": RadioGroupDemo,
  select: SelectDemo,
  combobox: ComboboxDemo,
  "multi-select": MultiSelectDemo,
  "date-picker": DatePickerDemo,
  "file-uploader": FileUploaderDemo,
  "input-field-array": InputFieldArrayDemo,
};
