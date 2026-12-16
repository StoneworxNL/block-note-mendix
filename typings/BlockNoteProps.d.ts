/**
 * This file was generated from BlockNote.xml
 * WARNING: All changes made to this file will be overwritten
 * @author Mendix Widgets Framework Team
 */
import { ActionValue, DynamicValue, EditableValue } from "mendix";
import { CSSProperties } from "react";

export type ThemeEnumEnum = "light" | "dark";

export type TextDirectionEnum = "auto" | "ltr" | "rtl";

export interface BlockNoteContainerProps {
    name: string;
    class: string;
    style?: CSSProperties;
    tabIndex?: number;
    jsonPayload: EditableValue<string>;
    isEditable: boolean;
    saveAction?: ActionValue;
    saveCaption?: DynamicValue<string>;
    themeEnum: ThemeEnumEnum;
    textDirection: TextDirectionEnum;
}

export interface BlockNotePreviewProps {
    /**
     * @deprecated Deprecated since version 9.18.0. Please use class property instead.
     */
    className: string;
    class: string;
    style: string;
    styleObject?: CSSProperties;
    readOnly: boolean;
    renderMode: "design" | "xray" | "structure";
    translate: (text: string) => string;
    jsonPayload: string;
    isEditable: boolean;
    saveAction: {} | null;
    saveCaption: string;
    themeEnum: ThemeEnumEnum;
    textDirection: TextDirectionEnum;
}
