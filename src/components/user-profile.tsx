
'use client';

import { useState, useEffect } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { User } from 'lucide-react';
import { Confetti } from './confetti';

export function UserProfile() {
  const [name, setName] = useState('Guest');
  const [avatar, setAvatar] = useState('/avatar-placeholder.svg');
  const [tempName, setTempName] = useState('Guest');
  const [tempAvatarFile, setTempAvatarFile] = useState<File | null>(null);
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    const savedName = localStorage.getItem('userName');
    const savedAvatar = localStorage.getItem('userAvatar');
    if (savedName) {
        setName(savedName);
        setTempName(savedName);
    }
    if (savedAvatar) setAvatar(savedAvatar);
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setTempAvatarFile(e.target.files[0]);
    }
  };

  const handleSave = () => {
    localStorage.setItem('userName', tempName);
    setName(tempName);
    setShowConfetti(true);
    setTimeout(() => setShowConfetti(false), 3000);

    if (tempAvatarFile) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        localStorage.setItem('userAvatar', base64String);
        setAvatar(base64String);
      };
      reader.readAsDataURL(tempAvatarFile);
    }
  };

  return (
    <div className="relative">
      {showConfetti && <Confetti />}
      <Dialog onOpenChange={(open) => { if (open) { setTempName(name); setTempAvatarFile(null); } }}>
        <DialogTrigger asChild>
          <div className="flex items-center gap-2 sm:gap-3 cursor-pointer group">
             <span className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors hidden sm:inline">
              Welcome, {name}!
            </span>
            <Avatar className="h-12 w-12 sm:h-14 sm:w-14 border-2 border-primary/50 group-hover:border-primary transition-all">
              <AvatarImage src={avatar} alt={name} />
              <AvatarFallback>
                <User className="h-7 w-7 sm:h-8 sm:w-8" />
              </AvatarFallback>
            </Avatar>
          </div>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Edit Profile</DialogTitle>
            <DialogDescription>
              Make changes to your profile here. Click save when you're done.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="name" className="text-right">
                Name
              </Label>
              <Input
                id="name"
                value={tempName}
                onChange={(e) => setTempName(e.target.value)}
                className="col-span-3"
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="picture" className="text-right">
                Picture
              </Label>
               <Input 
                  id="picture" 
                  type="file" 
                  onChange={handleFileChange} 
                  className="col-span-3"
                  accept="image/*"
                />
            </div>
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button onClick={handleSave} type="submit">Save changes</Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
