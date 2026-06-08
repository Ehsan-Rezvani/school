import React from 'react';
import { PageHeader } from '@/components/common/PageHeader';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Send, Mail, Inbox, AlertCircle } from 'lucide-react';

export default function Communication() {
  return (
    <div className="space-y-6 animate-fade-in h-[calc(100vh-120px)] flex flex-col">
      <PageHeader 
        title="Communication" 
        description="Messages, announcements, and notifications."
      />

      <div className="flex-1 grid grid-cols-1 md:grid-cols-4 gap-6 min-h-0">
        <Card className="col-span-1 border-border shadow-sm flex flex-col overflow-hidden">
          <CardContent className="p-4 flex-1 overflow-y-auto">
            <Button className="w-full justify-start rounded-sm mb-6" variant="default" type="button" onClick={() => console.log('compose')}>
              <Send className="mr-2 h-4 w-4" /> Compose Message
            </Button>
            
            <nav className="space-y-2">
              <Button variant="ghost" className="w-full justify-start bg-muted/50 rounded-sm" type="button" onClick={() => console.log('inbox')}>
                <Inbox className="mr-2 h-4 w-4" /> Inbox (3)
              </Button>
              <Button variant="ghost" className="w-full justify-start rounded-sm text-muted-foreground" type="button" onClick={() => console.log('sent')}>
                <Send className="mr-2 h-4 w-4" /> Sent
              </Button>
              <Button variant="ghost" className="w-full justify-start rounded-sm text-muted-foreground" type="button" onClick={() => console.log('announcements')}>
                <AlertCircle className="mr-2 h-4 w-4" /> Announcements
              </Button>
            </nav>
          </CardContent>
        </Card>

        <Card className="col-span-1 md:col-span-3 border-border shadow-sm flex flex-col overflow-hidden">
          <CardContent className="p-0 flex-1 flex flex-col min-h-0">
            <div className="border-b border-border p-4 shrink-0 flex items-center justify-between bg-muted/20">
              <h3 className="font-semibold text-lg">Inbox</h3>
            </div>
            
            <div className="flex-1 overflow-y-auto">
              <div className="divide-y divide-border">
                {[1, 2, 3].map((item) => (
                  <div key={item} className={`p-4 cursor-pointer transition-colors ${item === 1 ? 'bg-primary/5 hover:bg-primary/10' : 'hover:bg-muted/50'}`}>
                    <div className="flex justify-between items-start mb-1">
                      <h4 className={`text-sm ${item === 1 ? 'font-semibold text-foreground' : 'font-medium text-foreground'}`}>
                        {item === 1 ? 'Regarding term fees' : 'Mathematics Assignment Query'}
                      </h4>
                      <span className="text-xs text-muted-foreground whitespace-nowrap ml-4">
                        {item === 1 ? '10:30 AM' : 'Yesterday'}
                      </span>
                    </div>
                    <div className="flex items-center text-xs text-muted-foreground mb-2">
                      <Mail className="h-3 w-3 mr-1" />
                      <span>{item === 1 ? 'Finance Department' : 'Sarah Jenkins'}</span>
                    </div>
                    <p className="text-sm text-muted-foreground line-clamp-2 text-pretty">
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
