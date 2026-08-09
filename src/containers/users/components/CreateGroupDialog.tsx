'use client';
import { zodResolver } from '@hookform/resolvers/zod';
import { Loader2 } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { createUserGroup } from '@/api/userGroups/createUserGroup';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { createGroupSchema, type CreateGroupFormValues } from '../schemas/createGroupSchema';
interface CreateGroupDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onCreated?: (groupId: string) => void;
}
/**
 * Stateless create-group dialog. On submit it eagerly creates the group,
 * shows a toast, and notifies the parent (so the AssignGroupDrawer can
 * immediately assign the freshly-created group to its target user).
 */
export function CreateGroupDialog({ open, onOpenChange, onCreated }: CreateGroupDialogProps) {
    throw new Error("public-skeleton: not implemented");
}
