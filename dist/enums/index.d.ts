export declare enum UserRole {
    CLIENT = "CLIENT",
    CHEF = "CHEF",
    ADMIN = "ADMIN"
}
export declare enum ChefType {
    CLOUD_KITCHEN = "CLOUD_KITCHEN",
    IN_HOME_CHEF = "IN_HOME_CHEF"
}
export declare enum ServiceType {
    DELIVERY = "DELIVERY",
    IN_HOME_CHEF = "IN_HOME_CHEF"
}
export declare enum OrderStatus {
    PENDING = "PENDING",
    ACCEPTED = "ACCEPTED",
    COOKING = "COOKING",
    DELIVERING = "DELIVERING",
    BUYING_GROCERIES = "BUYING_GROCERIES",
    ON_THE_WAY = "ON_THE_WAY",
    COMPLETED = "COMPLETED",
    REJECTED = "REJECTED",
    TERMINATED = "TERMINATED"
}
export declare enum InHomeBookingType {
    STANDARD = "STANDARD",
    RECURRING = "RECURRING"
}
export declare enum VisitFrequency {
    WEEKLY = "WEEKLY",
    BIWEEKLY = "BIWEEKLY",
    MONTHLY = "MONTHLY"
}
export declare enum VisitStatus {
    PENDING = "PENDING",
    COMPLETION_REQUESTED = "COMPLETION_REQUESTED",
    COMPLETED = "COMPLETED",
    CANCELLED = "CANCELLED"
}
export declare enum ReviewType {
    STANDARD = "STANDARD",
    VISIT_LEVEL = "VISIT_LEVEL",
    PACKAGE_LEVEL = "PACKAGE_LEVEL"
}
export declare enum MessageType {
    TEXT = "TEXT",
    IMAGE = "IMAGE"
}
export declare enum MenuUnitType {
    PIECE = "PIECE",
    KILO = "KILO",
    LITER = "LITER",
    PORTION = "PORTION",
    PLATE = "PLATE",
    BOX = "BOX",
    TRAY = "TRAY",
    PACK = "PACK",
    CONTAINER = "CONTAINER",
    OTHER = "OTHER"
}
export declare enum IdentityVerificationStatus {
    PENDING = "PENDING",
    APPROVED = "APPROVED",
    REJECTED = "REJECTED"
}
export declare enum NotificationType {
    NEW_ORDER = "NEW_ORDER",
    ORDER_ACCEPTED = "ORDER_ACCEPTED",
    ORDER_REJECTED = "ORDER_REJECTED",
    ORDER_STATUS_UPDATE = "ORDER_STATUS_UPDATE",
    ORDER_COMPLETED = "ORDER_COMPLETED",
    ORDER_TERMINATED = "ORDER_TERMINATED",
    NEW_MESSAGE = "NEW_MESSAGE",
    VISIT_COMPLETION_REQUESTED = "VISIT_COMPLETION_REQUESTED",
    VISIT_VERIFIED = "VISIT_VERIFIED",
    NEW_REVIEW = "NEW_REVIEW",
    VERIFICATION_APPROVED = "VERIFICATION_APPROVED",
    VERIFICATION_REJECTED = "VERIFICATION_REJECTED"
}
