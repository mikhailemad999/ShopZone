from rest_framework import permissions


class IsAdminUser(permissions.BasePermission):
    """Allow access only to admin role users."""

    def has_permission(self, request, view):
        return bool(
            request.user and
            request.user.is_authenticated and
            request.user.is_admin_user
        )


class IsAdminOrReadOnly(permissions.BasePermission):
    """Read-only for everyone; write access for admins only."""

    def has_permission(self, request, view):
        if request.method in permissions.SAFE_METHODS:
            return True
        return bool(
            request.user and
            request.user.is_authenticated and
            request.user.is_admin_user
        )


class IsOwnerOrAdmin(permissions.BasePermission):
    """Allow owners or admins to access an object."""

    def has_object_permission(self, request, view, obj):
        if request.user.is_admin_user:
            return True
        if hasattr(obj, 'user'):
            return obj.user == request.user
        if hasattr(obj, 'cart'):
            return obj.cart.user == request.user
        return False
