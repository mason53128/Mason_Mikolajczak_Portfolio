import data from "./projects.json";

// Newest first, by start date ("YYYY-MM").
export const projects = [...data].sort((a, b) => b.date.localeCompare(a.date));

const month = (value) =>
    value === "present"
        ? "Present"
        : new Date(`${value}-01T00:00`).toLocaleDateString("en-US", { month: "short", year: "numeric" });

export const dateRange = ({ date, end }) => (end ? `${month(date)} – ${month(end)}` : month(date));
