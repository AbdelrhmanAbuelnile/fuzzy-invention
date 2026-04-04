import { UserRole, ChefType, MenuUnitType, ServiceType, OrderStatus, NotificationType, InHomeBookingType, VisitFrequency, VisitStatus } from '../enums';
export interface ILocation {
    type: 'Point';
    coordinates: [number, number];
}
export interface IChefZone {
    kitchenLocation: ILocation;
    maxRadiusKm?: number;
    includedGovernorates?: string[];
    excludedCities?: string[];
}
export interface IUser {
    _id: string;
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    role: UserRole;
    chefType?: ChefType;
    bio?: string;
    imageUrl?: string;
    cuisines?: string[];
    foodCategories?: string[];
    averageRating?: number;
    totalReviews?: number;
    zone?: IChefZone;
    nationalId?: string;
    refreshTokens?: string[];
    pushTokens?: string[];
    isDeleted?: boolean;
    createdAt?: string | Date;
    updatedAt?: string | Date;
}
export interface IAddress {
    _id: string;
    clientId: string | IUser;
    label: string;
    governorate: string;
    city: string;
    street: string;
    buildingNo?: string;
    floorNo?: string;
    apartmentNo?: string;
    landmark?: string;
    location: ILocation;
    isDefault?: boolean;
    createdAt?: string | Date;
    updatedAt?: string | Date;
}
export interface IMenuOption {
    name: string;
    nameEn?: string;
    price: number;
}
export interface IMenu {
    _id: string;
    providerId: string | IUser;
    dishId: string;
    menuCategory?: string | null;
    cuisineId: string;
    foodCategoryId: string;
    price?: number;
    unitType: MenuUnitType;
    hasOptions: boolean;
    options?: IMenuOption[];
    description?: string;
    images?: string[];
    imagePublicIds?: string[];
    preparingDays?: number;
    isAvailable?: boolean;
    isDeleted?: boolean;
    createdAt?: string | Date;
    updatedAt?: string | Date;
}
export interface IOrderItemSnapshot {
    menuId: string | IMenu;
    dishId?: string;
    name: string;
    imageUrl?: string;
    unitType: MenuUnitType | string;
    quantity: number;
    unitPrice: number;
    selectedOption?: {
        name: string;
        price: number;
    };
    notes?: string;
    totalPrice: number;
}
export interface IStatusHistory {
    status: OrderStatus | string;
    timestamp: string | Date;
    note?: string;
}
export interface IVisitDate {
    _id?: string;
    date: string | Date;
    status: VisitStatus;
    completionRequestedAt?: string | Date;
    completedAt?: string | Date;
    cancelledAt?: string | Date;
    cancelReason?: string;
    reviewId?: string;
}
export interface IOrder {
    _id: string;
    clientId: string | IUser;
    providerId: string | IUser;
    serviceType: ServiceType;
    status: OrderStatus;
    items?: IOrderItemSnapshot[];
    deliveryAddressId?: string | IAddress;
    scheduledFor?: string | Date;
    inHomeDetails?: {
        serviceId?: string;
        packageId?: string;
        bookingType?: InHomeBookingType;
        visitFrequency?: VisitFrequency;
        visitDates?: IVisitDate[];
        startDate?: string | Date;
        endDate?: string | Date;
        visitsCompleted?: number;
        totalVisits?: number;
        packageReviewId?: string;
    };
    totalAmount: number;
    paymentMethod: 'CARD' | 'CASH';
    notes?: string;
    statusHistory?: IStatusHistory[];
    rejectionReason?: string;
    terminationReason?: string;
    autoRejectJobId?: string;
    createdAt?: string | Date;
    updatedAt?: string | Date;
}
export interface INotification {
    _id: string;
    userId: string | IUser;
    type: NotificationType;
    title: string;
    body: string;
    referenceId?: string;
    referenceType?: string;
    isRead: boolean;
    createdAt?: string | Date;
    updatedAt?: string | Date;
}
