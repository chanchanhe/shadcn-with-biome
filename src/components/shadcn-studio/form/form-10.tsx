import { zodResolver } from '@hookform/resolvers/zod';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@radix-ui/react-popover';
import { format } from 'date-fns';
import { CalendarIcon, CheckCheckIcon } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { z } from 'zod';
import { Alert, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils.ts';

const ContactUSFormDemo = () => {
  const FormSchema = z.object({
    email: z
      .email({ message: 'Please enter a valid email address.' })
      .min(1, 'Email is required'),
    issue: z.string().min(1, {
      message: 'Kindly select an issue.',
    }),
    selectedOption: z.string().nonempty({
      message: 'Selection of an option is required.',
    }),
    message: z
      .string()
      .min(50, 'Describe your issue using at least 50 characters.'),
    dob: z.object({
      from: z.date(),
      to: z.date(),
    }),
  });

  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      email: '',
      issue: '',
      selectedOption: '',
      message: '',
      dob: { from: new Date(), to: new Date() },
    },
  });

  const onSubmit = () => {
    toast.custom(() => (
      <Alert className="border-green-600 text-green-600 sm:w-122 dark:border-green-400 dark:text-green-400">
        <CheckCheckIcon />
        <AlertTitle>
          Issue submitted successfully! Our team will reach out to you shortly.
        </AlertTitle>
      </Alert>
    ));
  };

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="w-full space-y-6 max-h-[70vh] overflow-y-auto"
      >
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input placeholder="Email address" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="issue"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Issue</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Issue you are facing" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="damaged">Product is Damaged</SelectItem>
                  <SelectItem value="got-different">
                    Received wrong product
                  </SelectItem>
                  <SelectItem value="not-like">Not as expectation</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="selectedOption"
          render={({ field }) => (
            <FormItem className="space-y-3">
              <FormLabel>How can we help you?</FormLabel>
              <FormControl>
                <RadioGroup onValueChange={field.onChange} value={field.value}>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="replace" id="want-replace" />
                    <FormLabel htmlFor="want-replace" className="font-normal">
                      Need a product replacement
                    </FormLabel>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="refund" id="want-refund" />
                    <FormLabel htmlFor="want-refund" className="font-normal">
                      Need a refund
                    </FormLabel>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="support" id="want-support" />
                    <FormLabel htmlFor="want-support" className="font-normal">
                      Need guidance or support
                    </FormLabel>
                  </div>
                </RadioGroup>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="message"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Please describe your issue</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Provide detailed information about your issue"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="dob"
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel>Timeless Trends for You</FormLabel>
              <Popover>
                <PopoverTrigger asChild>
                  <FormControl>
                    <Button
                      variant={'outline'}
                      className={cn(
                        'pl-3 text-left font-normal',
                        !field.value && 'text-muted-foreground',
                      )}
                    >
                      {field.value?.from ? (
                        field.value.to ? (
                          <>
                            {format(field.value.from, 'PPP')} –{' '}
                            {format(field.value.to, 'PPP')}
                          </>
                        ) : (
                          format(field.value.from, 'PPP')
                        )
                      ) : (
                        <span>Pick a date range</span>
                      )}
                      <CalendarIcon className="ml-auto opacity-50" />
                    </Button>
                  </FormControl>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0 z-2" align="start">
                  <Calendar
                    mode="range"
                    selected={field.value}
                    numberOfMonths={2}
                    onSelect={(range, selectedDay) => {
                      const current = field.value;

                      // 이미 from + to가 있는 상태라면
                      if (current?.from && current?.to) {
                        // 첫 클릭은 무조건 새 from
                        field.onChange({
                          from: selectedDay,
                          to: undefined,
                        });
                        return;
                      }

                      // 일반 range 선택
                      field.onChange(range);
                    }}
                    // disabled={(date) =>
                    //   date < new Date('2020-01-01') || date > new Date()
                    // }
                  />
                </PopoverContent>
              </Popover>
              <FormDescription>
                Enter your birth date to reveal styles and outfits tailored to
                your fashion journey.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" className="shrink-0 sticky bottom-0 z-1 w-full">
          Submit
        </Button>
      </form>
    </Form>
  );
};

export default ContactUSFormDemo;
