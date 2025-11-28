import * as React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
// eslint-disable-next-line @typescript-eslint/no-unused-vars
import DayPicker, { ClassNames } from "react-day-picker";

import { cn } from "../../lib/utils";
import { buttonVariants } from "../UI/button";

export type CalendarProps = React.ComponentProps<typeof DayPicker> & {
    showOutsideDays?: boolean;
};

function Calendar({
    className,
    classNames,
    showOutsideDays = true,
    ...props
}: CalendarProps) {
    return (
        <DayPicker
            showOutsideDays={showOutsideDays}
            className={cn("p-3", className)}
            classNames={{
                // OBRIGATÓRIOS (strings vazias quando não usados)
                month: "space-y-4",
                caption: "flex justify-center pt-1 relative items-center",
                day: cn(
                    buttonVariants({ variant: "ghost" }),
                    "h-9 w-9 p-0 font-normal aria-selected:opacity-100"
                ),

                // ESTADOS
                selected:
                    "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground focus:bg-primary focus:text-primary-foreground",
                disabled: "text-muted-foreground opacity-50",

                // Permite sobrescrever
                ...classNames,
            }}
            components={{
                IconLeft: () => <ChevronLeft className="h-4 w-4" />,
                IconRight: () => <ChevronRight className="h-4 w-4" />,
            }}
            {...props}
        />
    );
}

Calendar.displayName = "Calendar";

export { Calendar };
