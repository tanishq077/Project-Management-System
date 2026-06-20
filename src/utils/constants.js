export const UserRolesEnum ={
    Admin: "admin",
    PROJECT_ADMIN:"Project_admin",
    MEMBER:"member"
}

export const AvailableUserRoll =Object.values(UserRolesEnum) //array 

export const TaskStatusEnum={
    TODO: "todo",
    IN_PROGRESS:"in_progress",
    DONE:"Done",
};

export const AvailableTaskStatues=Object.values(TaskStatusEnum);