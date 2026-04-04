"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NotificationType = exports.IdentityVerificationStatus = exports.MenuUnitType = exports.MessageType = exports.ReviewType = exports.VisitStatus = exports.VisitFrequency = exports.InHomeBookingType = exports.OrderStatus = exports.ServiceType = exports.ChefType = exports.UserRole = void 0;
var UserRole;
(function (UserRole) {
    UserRole["CLIENT"] = "CLIENT";
    UserRole["CHEF"] = "CHEF";
    UserRole["ADMIN"] = "ADMIN";
})(UserRole || (exports.UserRole = UserRole = {}));
var ChefType;
(function (ChefType) {
    ChefType["CLOUD_KITCHEN"] = "CLOUD_KITCHEN";
    ChefType["IN_HOME_CHEF"] = "IN_HOME_CHEF";
})(ChefType || (exports.ChefType = ChefType = {}));
var ServiceType;
(function (ServiceType) {
    ServiceType["DELIVERY"] = "DELIVERY";
    ServiceType["IN_HOME_CHEF"] = "IN_HOME_CHEF";
})(ServiceType || (exports.ServiceType = ServiceType = {}));
var OrderStatus;
(function (OrderStatus) {
    OrderStatus["PENDING"] = "PENDING";
    OrderStatus["ACCEPTED"] = "ACCEPTED";
    OrderStatus["COOKING"] = "COOKING";
    OrderStatus["DELIVERING"] = "DELIVERING";
    OrderStatus["BUYING_GROCERIES"] = "BUYING_GROCERIES";
    OrderStatus["ON_THE_WAY"] = "ON_THE_WAY";
    OrderStatus["COMPLETED"] = "COMPLETED";
    OrderStatus["REJECTED"] = "REJECTED";
    OrderStatus["TERMINATED"] = "TERMINATED";
})(OrderStatus || (exports.OrderStatus = OrderStatus = {}));
var InHomeBookingType;
(function (InHomeBookingType) {
    InHomeBookingType["STANDARD"] = "STANDARD";
    InHomeBookingType["RECURRING"] = "RECURRING";
})(InHomeBookingType || (exports.InHomeBookingType = InHomeBookingType = {}));
var VisitFrequency;
(function (VisitFrequency) {
    VisitFrequency["WEEKLY"] = "WEEKLY";
    VisitFrequency["BIWEEKLY"] = "BIWEEKLY";
    VisitFrequency["MONTHLY"] = "MONTHLY";
})(VisitFrequency || (exports.VisitFrequency = VisitFrequency = {}));
var VisitStatus;
(function (VisitStatus) {
    VisitStatus["PENDING"] = "PENDING";
    VisitStatus["COMPLETION_REQUESTED"] = "COMPLETION_REQUESTED";
    VisitStatus["COMPLETED"] = "COMPLETED";
    VisitStatus["CANCELLED"] = "CANCELLED";
})(VisitStatus || (exports.VisitStatus = VisitStatus = {}));
var ReviewType;
(function (ReviewType) {
    ReviewType["STANDARD"] = "STANDARD";
    ReviewType["VISIT_LEVEL"] = "VISIT_LEVEL";
    ReviewType["PACKAGE_LEVEL"] = "PACKAGE_LEVEL";
})(ReviewType || (exports.ReviewType = ReviewType = {}));
var MessageType;
(function (MessageType) {
    MessageType["TEXT"] = "TEXT";
    MessageType["IMAGE"] = "IMAGE";
})(MessageType || (exports.MessageType = MessageType = {}));
var MenuUnitType;
(function (MenuUnitType) {
    MenuUnitType["PIECE"] = "PIECE";
    MenuUnitType["KILO"] = "KILO";
    MenuUnitType["LITER"] = "LITER";
    MenuUnitType["PORTION"] = "PORTION";
    MenuUnitType["PLATE"] = "PLATE";
    MenuUnitType["BOX"] = "BOX";
    MenuUnitType["TRAY"] = "TRAY";
    MenuUnitType["PACK"] = "PACK";
    MenuUnitType["CONTAINER"] = "CONTAINER";
    MenuUnitType["OTHER"] = "OTHER";
})(MenuUnitType || (exports.MenuUnitType = MenuUnitType = {}));
var IdentityVerificationStatus;
(function (IdentityVerificationStatus) {
    IdentityVerificationStatus["PENDING"] = "PENDING";
    IdentityVerificationStatus["APPROVED"] = "APPROVED";
    IdentityVerificationStatus["REJECTED"] = "REJECTED";
})(IdentityVerificationStatus || (exports.IdentityVerificationStatus = IdentityVerificationStatus = {}));
var NotificationType;
(function (NotificationType) {
    NotificationType["NEW_ORDER"] = "NEW_ORDER";
    NotificationType["ORDER_ACCEPTED"] = "ORDER_ACCEPTED";
    NotificationType["ORDER_REJECTED"] = "ORDER_REJECTED";
    NotificationType["ORDER_STATUS_UPDATE"] = "ORDER_STATUS_UPDATE";
    NotificationType["ORDER_COMPLETED"] = "ORDER_COMPLETED";
    NotificationType["ORDER_TERMINATED"] = "ORDER_TERMINATED";
    NotificationType["NEW_MESSAGE"] = "NEW_MESSAGE";
    NotificationType["VISIT_COMPLETION_REQUESTED"] = "VISIT_COMPLETION_REQUESTED";
    NotificationType["VISIT_VERIFIED"] = "VISIT_VERIFIED";
    NotificationType["NEW_REVIEW"] = "NEW_REVIEW";
    NotificationType["VERIFICATION_APPROVED"] = "VERIFICATION_APPROVED";
    NotificationType["VERIFICATION_REJECTED"] = "VERIFICATION_REJECTED";
})(NotificationType || (exports.NotificationType = NotificationType = {}));
